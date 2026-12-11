import type { APIRoute } from "astro";
export const prerender = false;
const SUCCESS =
  "Thank you. Your inquiry has been received. The Hegrix team will follow up using the contact details you provided.";
const FAILURE =
  "We could not confirm delivery of your inquiry. Please email info@hegrix.com or try again later.";
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
export function validateLead(p: Record<string, unknown>) {
  const retail = p.leadType === "retail360-demo";
  const requestId = retail ? text(p.requestId) : "";
  const fullName = text(p.fullName || p.name),
    email = text(p.email).toLowerCase(),
    companyName = text(p.companyName || p.company),
    country = text(p.country),
    message = text(p.message),
    service = retail ? "Hegrix Retail360 demo" : text(p.service),
    mobileNumber = [text(p.countryCode), text(p.mobileNumber || p.phone)]
      .filter(Boolean)
      .join(" "),
    sourcePage = text(p.sourcePage || p.pageSource || p.source);
  if (!fullName || fullName.length > 100)
    return { error: "Enter your name (up to 100 characters)." };
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return { error: "Enter a valid email address." };
  if (!retail && (message.length < 20 || message.length > 5000))
    return { error: "Describe your project in 20 to 5,000 characters." };
  if (
    companyName.length > 160 ||
    country.length > 100 ||
    service.length > 160 ||
    sourcePage.length > 500
  )
    return { error: "One or more fields are too long." };
  if (
    !retail &&
    mobileNumber &&
    !/^\+?[0-9][0-9\s().-]{6,29}$/.test(mobileNumber)
  )
    return {
      error:
        "Enter a valid phone number, or leave the optional phone field empty.",
    };
  if (p.consent !== "yes" && p.consent !== true)
    return { error: "Please consent to being contacted about this inquiry." };
  const details = [];
  if (retail) {
    if (!companyName) return { error: "Enter your company name." };
    if (
      mobileNumber.length > 30 ||
      !/^\+?\d(?:[\s().-]*\d){6,14}[\s().-]*$/.test(mobileNumber)
    )
      return { error: "Enter a phone number with 7 to 15 digits." };
    const storeCount = text(p.storeCount);
    const industry = text(p.industry);
    if (
      !storeCount ||
      storeCount.length > 20 ||
      !industry ||
      industry.length > 100
    )
      return { error: "Select your number of stores and industry." };
    if (
      requestId &&
      !/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(
        requestId,
      )
    )
      return { error: "Refresh the page and try sending your request again." };
    if (message.length > 3600)
      return { error: "Use up to 3,600 characters for additional notes." };
    details.push("Stores: " + storeCount, "Industry: " + industry);
    for (const [field, label, max] of [
      ["currentSystem", "Current POS or ERP", 160],
      ["commercePlatform", "eCommerce platform", 160],
      ["skuCount", "Approximate SKU count", 12],
      ["posCounters", "POS counters", 12],
      ["timeline", "Preferred timeline", 160],
      ["challenges", "Operational challenges", 500],
    ] as const) {
      const value = text(p[field]);
      if (value.length > max || (value && max === 12 && !/^\d+$/.test(value)))
        return { error: "Review the optional field: " + label + "." };
      if (value) details.push(label + ": " + value);
    }
  }
  return {
    requestId,
    lead: {
      id: requestId || crypto.randomUUID(),
      fullName,
      email,
      companyName: companyName || "N/A",
      mobileNumber: mobileNumber || "N/A",
      country: country || "N/A",
      message: [
        ...(service ? ["[Service: " + service + "]"] : []),
        ...details,
        ...(message ? [message] : []),
      ].join("\n"),
      sourcePage:
        sourcePage.startsWith("/") && !sourcePage.startsWith("//")
          ? sourcePage.split("?")[0]
          : "/",
      submittedAt: new Date().toISOString(),
    },
  };
}
const response = (request: Request, message: string, status: number) => {
  const headers = {
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  };
  if ((request.headers.get("accept") || "").includes("text/html"))
    return new Response(
      '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Hegrix inquiry</title><body style="font:18px/1.7 system-ui;max-width:650px;margin:12vh auto;padding:24px"><h1>' +
        (status === 200 ? "Inquiry received" : "Please review your inquiry") +
        "</h1><p>" +
        message +
        '</p><a href="/contact-us/">Return to contact page</a><p><a href="mailto:info@hegrix.com">info@hegrix.com</a></p></body></html>',
      {
        status,
        headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
      },
    );
  return new Response(JSON.stringify({ message }), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });
};
export const POST: APIRoute = async ({ request }) => {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return response(
      request,
      "This form must be submitted from the Hegrix website.",
      403,
    );
  if (Number(request.headers.get("content-length") || 0) > 16000)
    return response(request, "This inquiry is too large.", 413);
  let payload: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > 16000)
      return response(request, "This inquiry is too large.", 413);
    const type = request.headers.get("content-type") || "";
    if (type.includes("application/json")) payload = JSON.parse(raw);
    else if (type.includes("application/x-www-form-urlencoded"))
      payload = Object.fromEntries(new URLSearchParams(raw));
    else return response(request, "Unsupported form format.", 415);
    if (!payload || Array.isArray(payload) || typeof payload !== "object")
      throw new Error("Invalid payload");
  } catch {
    return response(request, "Invalid form submission.", 400);
  }
  if (text(payload.website)) return response(request, SUCCESS, 200);
  const validation = validateLead(payload);
  if ("error" in validation) return response(request, validation.error!, 400);
  const env = import.meta.env;
  if (
    Boolean(env.PUBLIC_TURNSTILE_SITE_KEY) !== Boolean(env.TURNSTILE_SECRET_KEY)
  )
    return response(request, FAILURE, 503);
  if (env.TURNSTILE_SECRET_KEY) {
    try {
      const token = text(payload["cf-turnstile-response"]);
      if (!token || token.length > 2048)
        return response(request, "Please complete spam verification.", 400);
      const check = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET_KEY,
            response: token,
          }),
          signal: AbortSignal.timeout(8000),
        },
      );
      const result = await check.json();
      if (
        !check.ok ||
        !result.success ||
        result.hostname !== new URL(request.url).hostname
      )
        return response(
          request,
          "Spam verification failed. Please retry.",
          400,
        );
    } catch {
      return response(
        request,
        "Spam verification is unavailable. Please retry or email info@hegrix.com.",
        503,
      );
    }
  }
  const url = env.SUPABASE_URL,
    key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return response(request, FAILURE, 503);
  const lead = validation.lead;
  const record = {
    id: lead.id,
    full_name: lead.fullName,
    company_name: lead.companyName,
    email: lead.email,
    mobile_number: lead.mobileNumber,
    country: lead.country,
    message:
      "[Source Page: " +
      lead.sourcePage +
      "]\n[Contact consent: yes]\n" +
      lead.message,
    submitted_at: lead.submittedAt,
  };
  try {
    const saved = await fetch(
      url.replace(/\/$/, "") +
        "/rest/v1/leads" +
        (validation.requestId ? "?on_conflict=id&select=id" : ""),
      {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: "Bearer " + key,
          "Content-Type": "application/json",
          Prefer: validation.requestId
            ? "resolution=ignore-duplicates,return=representation"
            : "return=minimal",
        },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(10000),
      },
    );
    if (!saved.ok) return response(request, FAILURE, 502);
    if (validation.requestId) {
      const inserted = await saved.json();
      if (!Array.isArray(inserted)) return response(request, FAILURE, 502);
      if (inserted.length === 0) return response(request, SUCCESS, 200);
    }
  } catch {
    return response(request, FAILURE, 502);
  }
  // Durable Supabase storage is authoritative. CRM delivery is optional and must not make a saved lead appear to have failed.
  if (
    env.CRM_LEAD_WEBHOOK_URL &&
    env.CRM_LEAD_WEBHOOK_TOKEN &&
    /^https:\/\//.test(env.CRM_LEAD_WEBHOOK_URL)
  ) {
    try {
      const crm = await fetch(env.CRM_LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + env.CRM_LEAD_WEBHOOK_TOKEN,
        },
        body: JSON.stringify({ ...lead, consent: true }),
        signal: AbortSignal.timeout(3000),
      });
      if (!crm.ok)
        console.warn(
          "Optional CRM lead delivery failed; consult the stored lead.",
        );
    } catch {
      console.warn(
        "Optional CRM lead delivery unavailable; consult the stored lead.",
      );
    }
  }
  return response(request, SUCCESS, 200);
};

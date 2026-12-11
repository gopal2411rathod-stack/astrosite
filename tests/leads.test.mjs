import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import ts from "typescript";
const source = fs.readFileSync("src/pages/api/leads.ts", "utf8");
const env = {
  SUPABASE_URL: "https://example.supabase.co",
  SUPABASE_SERVICE_ROLE_KEY: "test-server-key",
};
async function endpoint(config = env) {
  const js = ts.transpileModule(
    source.replace("import.meta.env", JSON.stringify(config)),
    {
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ES2022,
      },
    },
  ).outputText;
  return import(
    "data:text/javascript;base64," +
      Buffer.from(js + "\n// " + Math.random()).toString("base64")
  );
}
const valid = {
  fullName: "Test Person",
  email: "test@example.com",
  message: "Please scope an ERP integration for our inventory workflow.",
  consent: "yes",
  sourcePage: "/services/odoo-development/",
  service: "Odoo & ERP",
};
function request(payload, headers = {}) {
  return new Request("https://hegrix.com/api/leads", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "https://hegrix.com",
      ...headers,
    },
    body: JSON.stringify(payload),
  });
}
const api = await endpoint();
test("valid payload permits optional company and phone, normalizes source and email", () => {
  const v = api.validateLead({
    ...valid,
    email: "TEST@EXAMPLE.COM",
    sourcePage: "/contact-us/?private=removed",
  });
  assert.equal(v.lead.email, "test@example.com");
  assert.equal(v.lead.mobileNumber, "N/A");
  assert.equal(v.lead.sourcePage, "/contact-us/");
});
test("rejects missing name, malformed email, short message, invalid phone, missing consent and long fields", () => {
  for (const change of [
    { fullName: "" },
    { email: "bad" },
    { message: "short" },
    { mobileNumber: "abc" },
    { consent: "" },
    { companyName: "a".repeat(161) },
    { message: "a".repeat(5001) },
  ])
    assert.ok(api.validateLead({ ...valid, ...change }).error);
});
test("external source URLs cannot persist credentials or query values", () => {
  assert.equal(
    api.validateLead({
      ...valid,
      sourcePage: "https://evil.test/?secret=token",
    }).lead.sourcePage,
    "/",
  );
});
test("cross-origin requests rejected before storage", async () => {
  const r = await api.POST({
    request: request(valid, { Origin: "https://evil.test" }),
  });
  assert.equal(r.status, 403);
});
test("invalid JSON, arrays and oversized payloads rejected", async () => {
  const malformed = new Request("https://hegrix.com/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{",
  });
  assert.equal((await api.POST({ request: malformed })).status, 400);
  assert.equal((await api.POST({ request: request([]) })).status, 400);
  assert.equal(
    (
      await api.POST({
        request: request({ ...valid, message: "a".repeat(17000) }),
      })
    ).status,
    413,
  );
});
test("honeypot submissions do not call a storage provider", async () => {
  let called = false;
  global.fetch = async () => {
    called = true;
    throw Error("Should not run");
  };
  assert.equal(
    (await api.POST({ request: request({ ...valid, website: "bot" }) })).status,
    200,
  );
  assert.equal(called, false);
});
test("missing storage configuration returns honest 503", async () => {
  const unconfigured = await endpoint({});
  const r = await unconfigured.POST({ request: request(valid) });
  assert.equal(r.status, 503);
  assert.ok(!(await r.text()).includes("test-server-key"));
});
test("stores complete lead with consent and source, then confirms success", async () => {
  let record;
  global.fetch = async (url, options) => {
    assert.equal(url, "https://example.supabase.co/rest/v1/leads");
    record = JSON.parse(options.body);
    assert.equal(options.headers.Authorization, "Bearer test-server-key");
    return new Response(null, { status: 201 });
  };
  const r = await api.POST({ request: request(valid) });
  assert.equal(r.status, 200);
  assert.ok(record.message.includes("[Contact consent: yes]"));
  assert.ok(
    record.message.includes("[Source Page: /services/odoo-development/]"),
  );
  assert.equal(r.headers.get("Cache-Control"), "no-store");
});
test("storage rejection and network failure expose no backend errors", async () => {
  global.fetch = async () =>
    new Response("sensitive database diagnostic", { status: 500 });
  let r = await api.POST({ request: request(valid) });
  assert.equal(r.status, 502);
  assert.ok(!(await r.text()).includes("diagnostic"));
  global.fetch = async () => {
    throw Error("private internal URL");
  };
  r = await api.POST({ request: request(valid) });
  assert.equal(r.status, 502);
  assert.ok(!(await r.text()).includes("internal"));
});
test("native URL encoded form works without JavaScript", async () => {
  global.fetch = async () => new Response(null, { status: 201 });
  const req = new Request("https://hegrix.com/api/leads", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "text/html",
    },
    body: new URLSearchParams(valid),
  });
  const r = await api.POST({ request: req });
  assert.equal(r.status, 200);
  assert.ok(r.headers.get("Content-Type").includes("text/html"));
  assert.ok((await r.text()).includes("Inquiry received"));
});
test("mismatched Turnstile keys fail closed", async () => {
  const secured = await endpoint({
    ...env,
    TURNSTILE_SECRET_KEY: "test-secret",
  });
  assert.equal((await secured.POST({ request: request(valid) })).status, 503);
});
test("Turnstile requires successful verification on the request hostname", async () => {
  const secured = await endpoint({
    ...env,
    TURNSTILE_SECRET_KEY: "test-secret",
    PUBLIC_TURNSTILE_SITE_KEY: "test-site",
  });
  assert.equal((await secured.POST({ request: request(valid) })).status, 400);
  global.fetch = async () =>
    Response.json({ success: true, hostname: "evil.test" });
  assert.equal(
    (
      await secured.POST({
        request: request({ ...valid, "cf-turnstile-response": "fake" }),
      })
    ).status,
    400,
  );
  let calls = 0;
  global.fetch = async () =>
    ++calls === 1
      ? Response.json({ success: true, hostname: "hegrix.com" })
      : new Response(null, { status: 201 });
  assert.equal(
    (
      await secured.POST({
        request: request({ ...valid, "cf-turnstile-response": "test-token" }),
      })
    ).status,
    200,
  );
  assert.equal(calls, 2);
});
test("optional CRM failure does not lose a durably saved inquiry", async () => {
  const connected = await endpoint({
    ...env,
    CRM_LEAD_WEBHOOK_URL: "https://crm.example.com/leads",
    CRM_LEAD_WEBHOOK_TOKEN: "test-crm",
  });
  let calls = 0;
  global.fetch = async () =>
    ++calls === 1
      ? new Response(null, { status: 201 })
      : new Response(null, { status: 503 });
  assert.equal((await connected.POST({ request: request(valid) })).status, 200);
  assert.equal(calls, 2);
});
test("Retail360 validates the demo fields and accepts an inquiry without notes", () => {
  const demo = {
    ...valid,
    leadType: "retail360-demo",
    companyName: "Example Retail",
    mobileNumber: "+91 98765 43210",
    storeCount: "2–5",
    industry: "Fashion & apparel",
    skuCount: "1200",
    message: "",
  };
  for (const change of [
    { companyName: "" },
    { mobileNumber: "+1 (111)" },
    { storeCount: "" },
    { industry: "" },
    { skuCount: "many" },
    { requestId: "invalid" },
  ])
    assert.ok(api.validateLead({ ...demo, ...change }).error);
  const { lead } = api.validateLead(demo);
  assert.match(lead.message, /Hegrix Retail360 demo/);
  assert.match(
    lead.message,
    /Stores: 2–5\nIndustry: Fashion & apparel\nApproximate SKU count: 1200/,
  );
});
test("a Retail360 retry with the same request ID stores and forwards the lead once", async () => {
  const connected = await endpoint({
    ...env,
    CRM_LEAD_WEBHOOK_URL: "https://crm.example.com/leads",
    CRM_LEAD_WEBHOOK_TOKEN: "test-crm",
  });
  const id = crypto.randomUUID();
  const demo = {
    ...valid,
    leadType: "retail360-demo",
    companyName: "Example Retail",
    mobileNumber: "+91 98765 43210",
    storeCount: "6–20",
    industry: "Electronics",
    requestId: id,
  };
  let inserts = 0;
  let deliveries = 0;
  global.fetch = async (url, options) => {
    assert.equal(JSON.parse(options.body).id, id);
    if (url === "https://crm.example.com/leads") {
      deliveries++;
      return new Response(null, { status: 200 });
    }
    assert.match(url, /on_conflict=id/);
    assert.match(options.headers.Prefer, /resolution=ignore-duplicates/);
    return Response.json(++inserts === 1 ? [{ id }] : [], { status: 201 });
  };
  for (let attempt = 0; attempt < 2; attempt++)
    assert.equal(
      (await connected.POST({ request: request(demo) })).status,
      200,
    );
  assert.equal(inserts, 2);
  assert.equal(deliveries, 1);
});

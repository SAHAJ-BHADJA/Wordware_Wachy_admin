import React, { useEffect, useMemo, useState } from "react";

const API_URL =
  "/api/wordware/released-app/be71501b-0e7e-421f-8653-1a39237221c0/run";
const API_KEY = "ww-6ka2SyX65Uaz0dfFOO0B4yeBM3p1MYSHDqA1f5ha43YRDjaqZGUqdC";

function normalizeReceivers(input: string): string {
  return input
    .split(/\n|,|;|\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .join(", ");
}

const SAMPLE_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Snacks at the Counter 🍪</title>
  <meta name="viewport" content="width=device-width,initial-scale=1">
</head>
<body style="margin:0; padding:0; background-color:#f4f6f8;">
  <center style="width:100%; background:#f4f6f8;">
    <div style="display:none; font-size:1px; color:#f4f6f8; line-height:1px; max-height:0; max-width:0; opacity:0; overflow:hidden;">
      Fresh snacks just arrived at the office counter—check ingredients before you grab!
    </div>

    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px; margin:0 auto; background:#ffffff;">
      <tr>
        <td style="padding:20px 24px; background:#0b5fff; color:#ffffff; font-family:Arial,Helvetica,sans-serif;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="font-size:20px; font-weight:700;">Snacks Are In! 🎉</td>
              <td align="right" style="font-size:12px; opacity:0.9;">Today • Office Counter</td>
            </tr>
          </table>
        </td>
      </tr>

      <tr>
        <td style="padding:20px 24px; font-family:Arial,Helvetica,sans-serif; color:#111827;">
          <p style="margin:0 0 10px; font-size:18px; font-weight:700;">Grab a bite, check ingredients first</p>
          <p style="margin:0; font-size:14px; line-height:1.6;">
            We’ve stocked the counter with fresh snacks. Browse the list below and tap
            <span style="font-weight:700;">Ingredients</span> to see what's inside—helpful for allergens and dietary preferences.
          </p>
        </td>
      </tr>

      <tr>
        <td style="padding:0 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse; border:1px solid #e5e7eb;">
            <tr>
              <th align="left" style="padding:12px 14px; background:#f9fafb; font-family:Arial,Helvetica,sans-serif; font-size:12px; color:#374151; border-bottom:1px solid #e5e7eb;">Snack</th>
              <th align="left" style="padding:12px 14px; background:#f9fafb; font-family:Arial,Helvetica,sans-serif; font-size:12px; color:#374151; border-bottom:1px solid #e5e7eb;">Dietary</th>
              <th align="left" style="padding:12px 14px; background:#f9fafb; font-family:Arial,Helvetica,sans-serif; font-size:12px; color:#374151; border-bottom:1px solid #e5e7eb;">Details</th>
            </tr>

            <tr>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:14px; color:#111827; border-bottom:1px solid #f0f2f5;">
                Bhavnagari Gathiya
              </td>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:12px; color:#065f46;">
                <span style="display:inline-block; padding:2px 8px; border-radius:999px; background:#ecfdf5;">Vegetarian</span>
              </td>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:14px;">
                <a href="https://example.com/ingredients/bhavnagari-gathiya" style="color:#0b5fff; text-decoration:none;">Ingredients</a>
              </td>
            </tr>

            <tr>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:14px; color:#111827; border-bottom:1px solid #f0f2f5;">
                Star Gathiya
              </td>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:12px; color:#92400e;">
                <span style="display:inline-block; padding:2px 8px; border-radius:999px; background:#fffbeb;">Contains Gluten</span>
              </td>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:14px;">
                <a href="https://example.com/ingredients/star-gathiya" style="color:#0b5fff; text-decoration:none;">Ingredients</a>
              </td>
            </tr>

            <tr>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:14px; color:#111827; border-bottom:1px solid #f0f2f5;">
                Papdi Plain
              </td>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:12px; color:#86198f;">
                <span style="display:inline-block; padding:2px 8px; border-radius:999px; background:#fdf4ff;">May contain nuts</span>
              </td>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:14px;">
                <a href="https://example.com/ingredients/papdi-plain" style="color:#0b5fff; text-decoration:none;">Ingredients</a>
              </td>
            </tr>

            <tr>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:14px; color:#111827; border-bottom:1px solid #f0f2f5;">
                Chocolate Burfi
              </td>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:12px; color:#991b1b;">
                <span style="display:inline-block; padding:2px 8px; border-radius:999px; background:#fef2f2;">Contains Dairy</span>
              </td>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:14px;">
                <a href="https://example.com/ingredients/chocolate-burfi" style="color:#0b5fff; text-decoration:none;">Ingredients</a>
              </td>
            </tr>

            <tr>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:14px; color:#111827; border-bottom:1px solid #f0f2f5;">
                Khakhra Masala
              </td>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:12px; color:#065f46;">
                <span style="display:inline-block; padding:2px 8px; border-radius:999px; background:#ecfdf5;">Vegan</span>
              </td>
              <td style="padding:12px 14px; font-family:Arial,Helvetica,sans-serif; font-size:14px;">
                <a href="https://example.com/ingredients/khakhra-masala" style="color:#0b5fff; text-decoration:none;">Ingredients</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <tr>
        <td style="padding:16px 24px; font-family:Arial,Helvetica,sans-serif; color:#374151; font-size:12px;">
          ⚠️ <strong>Allergen reminder:</strong> If you have severe allergies, please review ingredients carefully and choose sealed items when available.
        </td>
      </tr>

      <tr>
        <td style="padding:8px 24px 24px; font-family:Arial,Helvetica,sans-serif;">
          <a href="https://example.com/snacks?utm_source=email&utm_medium=internal&utm_campaign=snack-drop"
             style="display:inline-block; background:#0b5fff; color:#ffffff; text-decoration:none; font-size:14px; font-weight:700; padding:10px 16px; border-radius:6px;">
            See Full Snack Menu
          </a>
        </td>
      </tr>

      <tr>
        <td style="padding:16px 24px 28px; font-family:Arial,Helvetica,sans-serif; color:#6b7280; font-size:12px; border-top:1px solid #e5e7eb;">
          Questions or requests (gluten-free, vegan, nut-free)? Reply to this email and we’ll try to stock it next time. 😊
          <br><br>
          <span style="opacity:0.8;">© {{Your Company}}, {{Your Office Location}}</span>
        </td>
      </tr>
    </table>
  </center>
</body>
</html>`;

export default function WordwareEmailUI() {
  const [emails, setEmails] = useState("sahajbhadja10@gmail.com");
  const [subject, setSubject] = useState("Snacks time");
  const [receiver, setReceiver] = useState(
    [
      "team@yourcompany.com",
      "snacks@yourcompany.com",
      "ops@yourcompany.com",
    ].join("\n")
  );
  const [body, setBody] = useState(SAMPLE_HTML);

  const [sending, setSending] = useState(false);
  const [resp, setResp] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // persist apiKey + draft to localStorage (hackathon-quality DX)
  useEffect(() => {
    const draft = localStorage.getItem("wordware_draft");
    if (draft) {
      try {
        const d = JSON.parse(draft);
        setEmails(d.emails ?? emails);
        setSubject(d.subject ?? subject);
        setReceiver(d.receiver ?? receiver);
        setBody(d.body ?? body);
      } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveDraft = () => {
    const d = { emails, subject, receiver, body };
    localStorage.setItem("wordware_draft", JSON.stringify(d));
  };

  const loadSample = () => setBody(SAMPLE_HTML);

  const normalizedReceiver = useMemo(
    () => normalizeReceivers(receiver),
    [receiver]
  );

  const payload = useMemo(
    () => ({
      inputs: {
        emails: emails.trim(),
        subject: subject.trim(),
        body: body,
        receiver: normalizedReceiver,
      },
      version: "^1.2",
    }),
    [emails, subject, body, normalizedReceiver]
  );

  const curlPreview = useMemo(() => {
    const safePayload = JSON.stringify(payload).replace(/"/g, '\\"');
    return `curl -X POST \\
  '${API_URL}' \\\n-  -H 'Authorization: Bearer YOUR_API_KEY' \\\n   -H 'Content-Type: application/json' \\\n   -d "${safePayload}"`;
  }, [payload]);

  async function handleSend(e?: React.FormEvent) {
    e?.preventDefault();
    setError(null);

    // minimal validation
    if (!emails.trim()) {
      setError("'emails' is required");
      return;
    }
    if (!subject.trim()) {
      setError("'subject' is required");
      return;
    }
    if (!body.trim()) {
      setError("'body' (HTML) is required");
      return;
    }

    setSending(true);
    setResp(null);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const text = await res.text();
      let json: any = null;
      try {
        json = JSON.parse(text);
      } catch {
        json = { raw: text };
      }

      if (!res.ok) {
        setError(`HTTP ${res.status}: ${res.statusText}`);
      }
      setResp(json);
    } catch (err: any) {
      setError(err?.message || String(err));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Wordware's Watchy</h1>
        </header>

        <form
          onSubmit={handleSend}
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {/* Left column: form */}
          <div className="md:col-span-2 space-y-4">
            <div className="rounded-2xl bg-white p-4 shadow-sm grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium">emails</label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring"
                  value={emails}
                  onChange={(e) => setEmails(e.target.value)}
                  placeholder="sender@yourcompany.com"
                />
              </div>
              <div className="md:col-span-2">
                <label className="mb-1 block text-sm font-medium">subject</label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Snacks time"
                />
              </div>
              <div className="md:col-span-2">
                <label className="mb-1 block text-sm font-medium">receiver (one per line or comma-separated)</label>
                <textarea
                  className="h-28 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring"
                  value={receiver}
                  onChange={(e) => setReceiver(e.target.value)}
                  placeholder={"team@yourco.com\nops@yourco.com"}
                />
                <p className="mt-1 text-xs text-gray-500">Normalized to comma-separated string: <span className="font-mono">{normalizedReceiver}</span></p>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <label className="block text-sm font-medium">body (HTML)</label>
                <div className="space-x-2">
                  <button
                    type="button"
                    onClick={loadSample}
                    className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50"
                  >
                    Paste sample template
                  </button>
                  <button
                    type="button"
                    onClick={saveDraft}
                    className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50"
                  >
                    Save draft
                  </button>
                </div>
              </div>
              <textarea
                className="h-72 w-full rounded-lg border border-gray-300 px-3 py-2 font-mono text-sm focus:outline-none focus:ring"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="<!doctype html>..."
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={sending}
                className="rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
              >
                {sending ? "Sending…" : "Send via Wordware"}
              </button>
              {error && (
                <span className="text-sm text-red-600">{error}</span>
              )}
            </div>

            {resp && (
              <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
                <div className="mb-2 text-sm font-semibold">Response</div>
                <pre className="overflow-x-auto rounded-lg bg-gray-900 p-3 text-xs text-gray-100">{JSON.stringify(resp, null, 2)}</pre>
              </div>
            )}
          </div>

          {/* Right column: live preview + cURL */}
          <div className="space-y-4">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <div className="text-sm font-semibold">Live HTML Preview</div>
                <button
                  type="button"
                  className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50"
                  onClick={() => navigator.clipboard.writeText(body)}
                >
                  Copy HTML
                </button>
              </div>
              <div className="overflow-hidden rounded-lg border">
                <iframe title="email-preview" className="h-[520px] w-full" srcDoc={body} />
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <div className="text-sm font-semibold">cURL Preview</div>
                <button
                  type="button"
                  className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50"
                  onClick={() => navigator.clipboard.writeText(curlPreview)}
                >
                  Copy cURL
                </button>
              </div>
              <pre className="overflow-x-auto rounded-lg bg-gray-900 p-3 text-xs text-gray-100">{curlPreview}</pre>
              <p className="mt-2 text-xs text-gray-500">
                Quick test from terminal. Uses current form values.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="mb-2 text-sm font-semibold">Tips (Hackathon-mode)</div>
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                <li>If you see CORS issues in browser, proxy through a tiny server or use the cURL.</li>
                <li>Persist API key + draft is built-in. Try refreshing now.</li>
                <li>Use the <span className="font-mono">receiver</span> box to paste any mix of newlines/commas; we’ll normalize.</li>
                <li>Ship fast: this single file is drop-in. Add a route and you’re done.</li>
              </ul>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

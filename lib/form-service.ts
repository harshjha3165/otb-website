/**
 * Where the Connect page form sends its submissions. This file is the only
 * place to change when switching form services.
 *
 * Google: a small Apps Script attached to OTB's Google Sheet saves each
 * submission as a row and emails it to work@otbhouse.in. The script and its
 * setup steps are in scripts/google-apps-script/Code.gs. Paste the web app
 * URL from "Deploy → Web app" into `endpoint` below. The URL is safe to
 * publish: it can only add rows and send OTB the details.
 *
 * Until an endpoint is set, the form tells visitors to email instead.
 */
export const formService = {
  endpoint:
    "https://script.google.com/macros/s/AKfycbx9Ew6uUQoGhBcMAdK2WeAMXSmLz1g7hYy0oLEvHlfM9sJwQeRvcCXH0uan9mdwj3yh/exec",
};

export type Enquiry = {
  /** "Brand" or "Creator". */
  type: string;
  subject: string;
  replyTo: string;
  /** Answers in form order, labelled as on the form. */
  fields: [label: string, value: string][];
  /** Hidden field that only bots fill in. */
  botcheck: boolean;
};

export type SendResult = "sent" | "failed" | "not-connected";

export async function sendEnquiry(enquiry: Enquiry): Promise<SendResult> {
  if (!formService.endpoint) return "not-connected";
  try {
    const response = await fetch(formService.endpoint, {
      method: "POST",
      // Plain text keeps this a "simple" request, which Apps Script accepts
      // from another site without a preflight check. The body is still JSON.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(enquiry),
    });
    const result: { success?: boolean } = await response.json();
    return response.ok && result.success ? "sent" : "failed";
  } catch {
    return "failed";
  }
}

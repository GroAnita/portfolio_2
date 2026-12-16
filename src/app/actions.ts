"use server";
import { Resend } from "resend";

export type ContactState = {
  status: "idle" | "sent" | "error";
  name?: string;
  email?: string;
  message?: string;
};

export async function sendMessage(
  _previousState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  // Sent back if something goes wrong, so the visitor's text isn't lost
  const failed: ContactState = { status: "error", name, email, message };

  // Only bots fill in this field, so pretend it worked
  if (formData.get("website")) {
    return { status: "sent" };
  }
  if (!name || !email.includes("@") || !message || message.length > 5000) {
    return failed;
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Portfolio <portfolio@nestundigital.no>",
      to: "hello@nestundigital.no",
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\nFrom: ${name} (${email})`,
    });

    if (error) {
      console.error("Resend error:", error);
      return failed;
    }
    return { status: "sent" };
  } catch (error) {
    console.error("Could not send message:", error);
    return failed;
  }
}

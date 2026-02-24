import { resend } from "@/lib/resend";
import VerificationEmail from "../../emailsTemp/VerificationEmail";
import { ApiResponse } from "@/types/apiResposne";

interface SendVerificationEmailParams {
  email: string;
  username: string;
  otp: string;
}

export async function sendVerificationEmail({
  email,
  username,
  otp,
}: SendVerificationEmailParams): Promise<ApiResponse> {
  try {
    await resend.emails.send({
      from: "True_Feedback <no-reply@alphacryptvpn.com>",
      to: email,
      subject: "Your Verification Code",
      react: VerificationEmail({ username, otp }),
    });
    return {
      success: true,
      message: "Verification email sent successfully",
    };
  } catch (error) {
    console.error("Error sending verification email:", error);
    return {
      success: false,
      message: "Failed to send verification email",
    };
  }
}


import ForgotPasswordForm from "./ForgotPasswordForm";

export const metadata = {
  title: "Forgot Password | Cyrasoft",
  description: "Recover your Cyrasoft account password.",
};

export default async function ForgotPasswordPage({ searchParams }) {
  const params = await searchParams;

  const variant = params?.role === "admin" ? "admin" : "user";

  return <ForgotPasswordForm variant={variant} />;
}

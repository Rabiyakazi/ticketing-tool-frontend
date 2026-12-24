
import LoginForm from "../../auth-forms/LoginForm";

export const metadata = {
  title: "Admin Login | Cyrasoft",
  description: "Sign in to the Cyrasoft administration portal.",
};

export default function AdminLoginPage() {
  return (
    <LoginForm
      variant="admin"
      title="Admin Login"
      subtitle="Sign in to access the administration portal."
      showRegister={false}
    />
  );
}

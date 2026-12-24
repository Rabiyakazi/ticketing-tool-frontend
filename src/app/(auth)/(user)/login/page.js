
import LoginForm from "../../auth-forms/LoginForm";

export const metadata = {
  title: "User Login | Cyrasoft",
  description: "Sign in to your Cyrasoft support account.",
};

export default function UserLoginPage() {
  return (
    <LoginForm
      variant="user"
      title="Welcome Back"
      subtitle="Sign in to access your support account."
      showRegister={true}
    />
  );
}

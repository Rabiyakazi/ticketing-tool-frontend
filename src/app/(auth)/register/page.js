import RegisterForm from "../auth-forms/RegisterForm";

export const metadata = {
  title: "Create Account | CyraDesk",
  description:
    "Register your employee account to access the CyraDesk IT support portal.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
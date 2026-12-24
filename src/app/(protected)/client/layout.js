import "../../styles/common.css";
import "../../styles/modules.css";
import ClientShell from "./client-layout/ClientShell";

export default function ClientLayout({ children }) {
  return <ClientShell>{children}</ClientShell>;
}
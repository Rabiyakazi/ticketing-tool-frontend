
import "./globals.css";

export const metadata = {
  title: "CyraDesk | IT Support Portal",
  description:
    "CyraDesk is an internal IT support and ticket management portal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

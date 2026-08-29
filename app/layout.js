import "./globals.css";

export const metadata = {
  title: "Reflex — Metacognitive resilience for social comparison",
  description:
    "Reflex helps you notice comparison triggers, examine the thought, make room for the feeling, and act on what matters.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

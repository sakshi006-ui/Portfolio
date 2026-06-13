import "./globals.css";

export const metadata = {
  title: "Sakshi | Full Stack Developer",
  description: "Portfolio of Sakshi, a 3rd year Computer Engineering student and full-stack developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

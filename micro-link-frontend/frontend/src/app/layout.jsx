import "./global.css";

export const metadata = {
  title: "micro-link",
  description: "Connect with friends on micro-link.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

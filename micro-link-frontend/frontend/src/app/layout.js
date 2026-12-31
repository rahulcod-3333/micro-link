import "./globals.css";
import AppNavigation from "../components/AppNavigation";
import QueryProvider from "./providers/QueryProvider";

export const metadata = {
  title: "micro-link",
  description: "Connect with friends",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <AppNavigation/>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
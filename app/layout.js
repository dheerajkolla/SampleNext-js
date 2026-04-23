import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Insurance Agent",
  description: "Trusted Insurance Services",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
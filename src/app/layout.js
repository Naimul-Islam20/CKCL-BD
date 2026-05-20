// app/layout.js
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header/header";
import Footer from "@/components/layout/footer/footer";
import ChatWidget from "@/components/layout/chat/chat";
import AppProviders from "@/components/providers/AppProviders";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "kingpin",
  description: "kingpin Group of Companies",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body
        className={`${poppins.className} antialiased font-sans`}
        suppressHydrationWarning
      >
        <AppProviders>
          <Header />
          {children}
          <ChatWidget />
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}

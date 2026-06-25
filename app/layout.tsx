import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ReactNode } from "react";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata = {
  title: "KlinOnChain - Waste-to-Wealth",
  description: "Eco-Fintech platform solving the Lagos waste crisis.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${jakarta.className} overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}

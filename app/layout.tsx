import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "KlinOnChain - Waste-to-Wealth",
  description: "Eco-Fintech platform solving the Lagos waste crisis.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

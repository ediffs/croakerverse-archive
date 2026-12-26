import { Montserrat } from "next/font/google";
import "./globals.css";
import Snow from "@/components/Snow";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`bg-black ${montserrat.variable}`}>
      <body className="bg-black">
        <Snow />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}

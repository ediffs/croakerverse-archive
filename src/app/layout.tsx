import "./globals.css";
import Snow from "@/components/Snow";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`bg-black`}>
      <body className="bg-black">
        <Snow />
        {/* everything else sits above the snow */}
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}

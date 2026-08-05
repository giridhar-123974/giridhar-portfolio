import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";
import TopNav from "@/components/TopNav";
import SplashWrapper from "@/components/SplashWrapper";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
});

export const metadata: Metadata = {
  title: "Giridhar Naik | AI/ML & Full Stack Developer",
  description: "Portfolio of Bukke Giridhar Naik, a Full Stack Developer & AI Engineer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable} dark`} suppressHydrationWarning>
      <body className="antialiased h-screen text-white bg-[#06060A] overflow-hidden">
        {/* Background Gradients */}
        <div className="fixed top-0 left-0 w-full h-full z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[120px]" />
          <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[100px]" />
        </div>

        <div className="flex h-screen relative z-10">
          <SplashWrapper>
            <div className="flex-1 flex flex-col h-screen">
              <TopNav />
              <main className="flex-1 overflow-y-auto mt-20 p-6 md:p-8 custom-scrollbar">
                <div className="max-w-[1600px] mx-auto w-full h-full">
                  {children}
                </div>
              </main>
            </div>
          </SplashWrapper>
        </div>
      </body>
    </html>
  );
}

import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { RightPanel } from "@/components/layout/RightPanel";
import { ReactQueryProvider } from "@/components/providers/ReactQueryProvider";
import { AuthProvider } from "@/components/providers/SessionProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Student Progress Dashboard",
  description: "Track your applications, DSA, learning, and projects.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0B0F19] text-white overflow-hidden selection:bg-indigo-500/30 selection:text-indigo-200`}>
        <AuthProvider>
          <ReactQueryProvider>
            <div className="flex h-screen overflow-hidden relative">
              {/* Background Ambient Glow */}
              <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
              <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-pink-500/10 blur-[120px] pointer-events-none" />
              
              <Sidebar />
              
              <div className="flex-1 flex flex-col min-w-0 relative z-10">
                <Header />
                <main className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
                  <div className="max-w-6xl mx-auto w-full">
                    {children}
                  </div>
                </main>
              </div>

              <RightPanel />
            </div>
          </ReactQueryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

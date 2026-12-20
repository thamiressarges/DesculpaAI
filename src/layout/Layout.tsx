import type { PropsWithChildren } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export const Layout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <Navbar />
      <main className="max-w-[1200px] mx-auto px-4 w-full flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

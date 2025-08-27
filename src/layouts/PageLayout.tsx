import { useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

import { FloatingNavbar, FixedNavbar } from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { Sonner } from "@/components/common/Sonner";

export const PageLayout = ({ children }: Props) => {
  const [isOnTop, setIsOnTop] = useState<boolean>(true);

  window.addEventListener("scroll", () => {
    if (window.scrollY === 0) {
      return setIsOnTop(true);
    }
    setIsOnTop(false);
  });

  return (
    <div className="flex flex-col min-h-screen">
      {isOnTop ? <FixedNavbar /> : <FloatingNavbar />}
      <main className="px-8 grow">{children}</main>
      <Sonner />
      <Footer />
    </div>
  );
};

import { useState, type ReactNode } from "react";
type Props = {
  children: ReactNode;
};

import { FloatingNavbar } from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { Sonner } from "@/components/common/Sonner";
import ModalConfig from "@/components/general/ModalConfig";

export const PageLayout = ({ children }: Props) => {
  const [itIsOnTop, setIsOnTop] = useState<boolean>(true);
  const [openModalConfig, setOpenModalConfig] = useState<boolean>(false);

  window.addEventListener("scroll", () => {
    if (window.scrollY === 0) {
      return setIsOnTop(true);
    }
    setIsOnTop(false);
  });

  return (
    <div className="flex flex-col min-h-screen">
      <FloatingNavbar setOpenModalConfig={setOpenModalConfig} itIsOnTop={itIsOnTop} />
      <main className="px-8 grow">{children}</main>
      {openModalConfig && <ModalConfig onClose={() => setOpenModalConfig(false)} />}
      <Sonner />
      <Footer />
    </div>
  );
};

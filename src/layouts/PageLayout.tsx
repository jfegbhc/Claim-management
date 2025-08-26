import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { Sonner } from "@/components/common/Sonner";

export const PageLayout = ({ children }: Props) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="px-8 grow">{children}</main>
      <Sonner />
      <Footer />
    </div>
  );
};

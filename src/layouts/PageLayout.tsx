import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

export const PageLayout = ({ children }: Props) => {
  return (
    <>
      <Navbar />
      <main className="px-8">{children}</main>
      <Footer />
    </>
  );
};

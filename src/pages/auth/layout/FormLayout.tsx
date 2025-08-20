import clsx from "clsx";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  subtitle: string;
  login?: boolean;
};

export const FormLayout = ({ children, subtitle = "", login = false }: Props) => {
  return (
    <div>
      <div className="form-container bg-white">
        <div className="flex justify-center ">
          <img style={{ width: "4rem", height: "4rem" }} src="/images/isotipo-red.webp" alt="isotipo" />
          <img style={{ width: "12rem" }} src="/images/logotipo-red.webp" alt="logotipo" />
        </div>
        <h4 className="primary-color subtitle mt-2 mb-4 text-center">{subtitle}</h4>
        {children}
      </div>
      {/* <div
        className={
          clsx(("bg-[#9d2235] relative  z-10 -left-4 -top-4 rounded-3xl rotate-8"),
          { "w-100 h-110": login, "w-100 h-145": login })
        }
      ></div> */}
    </div>
  );
};

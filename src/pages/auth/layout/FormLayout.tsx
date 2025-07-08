import type { ReactNode } from "react";


type Props = {
  children: ReactNode;
  subtitle: string;
};

export const FormLayout = ({ children, subtitle = '' }: Props) => {
  return (
    <div className=" form-container ">
      <div  className="flex justify-center">
        <img
          style={{ width: "4rem", height: '4rem' }}
          src="../../../../src/assets/images/isotipo-red.webp"
          alt="isotipo"
        />
        <img style={{ width: "12rem" }} src="../../../../src/assets/images/logotipo-red.webp" alt="logotipo" />
      </div>
      <h4 className="primary-color subtitle mt-2 mb-4 text-center">{subtitle}</h4>
      {children}
    </div>
  );
};

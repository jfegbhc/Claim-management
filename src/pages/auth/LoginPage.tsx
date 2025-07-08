import { FormLayout } from "./layout/FormLayout";

import "./auth.css";
import "../../styles/index.css";

export const LoginPage = () => {
  return (
    <div className="flex ">
      <div className="background-red flex-2"> </div>
      <div className="flex-2 flex justify-center items-center pr-4 pl-4">
        <FormLayout subtitle="Gestor de Demandas">
          <form className="flex flex-col gap-4" action="">
            <input className="form-control" type="text" placeholder="Usuario" />
            <input className="form-control" type="password" placeholder="Contraseña" />
            <button className="btn btn-bhc" type="submit">
              Ingresar
            </button>
          </form>
        </FormLayout>
      </div>
    </div>
  );
};

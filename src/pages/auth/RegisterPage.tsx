import { FormLayout } from "./layout/FormLayout"

import "./auth.css";
import "../../styles/index.css";

export const RegisterPage = () => {
  return (
    <div className="flex ">
      <div className="background-red flex-2"> </div>
      <div className="flex-2 flex justify-center items-center pr-4 pl-4">
        <FormLayout subtitle="Gestor de Demandas">
          <form className="flex flex-col gap-3" action="">
            <input className="form-control" type="text" placeholder="Nombre completo" />
            <input className="form-control" type="text" placeholder="Bufete representante" />
            <input className="form-control" type="text" placeholder="correo electrónico" />
            <input className="form-control" type="text" placeholder="Teléfono" />
            <textarea className="form-control" rows={3} placeholder="Deja un mensaje para ponernos en contacto" />
            <button className="btn btn-bhc" type="submit">
              Ingresar
            </button>
          </form>
        </FormLayout>
      </div>
    </div>
  );
}

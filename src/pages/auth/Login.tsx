import { Link } from "react-router";
import { useAuth0 } from "@auth0/auth0-react";

import { FormLayout } from "./layout/FormLayout";
import "./auth.css";
import { ButtonBox } from "../../components/common/ButtonBox";

export const Login = () => {
  const {loginWithRedirect } = useAuth0();

  return (
    <div className="flex">
      <div className="background-red flex-2"> </div>
      <div className="flex-2 flex justify-center items-center pr-4 pl-4 animate__animated animate__fadeIn">
        <FormLayout subtitle="Gestor de Demandas" login>
          <form className="flex flex-col gap-4" onSubmit={() => loginWithRedirect()}>
            <ButtonBox title="ingresar" />
          </form>
          <div className="flex flex-col items-end primary-text">
            ¿No eres parte aún?
            <Link className="primary-text" to="/auth/register">
              Regístrate
            </Link>
          </div>
        </FormLayout>
      </div>
    </div>
  );
};

import { Link } from "react-router";

import { FormLayout } from "./layout/FormLayout";

import "./auth.css";
import "../../styles/index.css";
import { useForm } from "../../hooks/useForm";
import { Button } from "../../components/common/Button";
import TextBox from "../../components/common/TextBox";

export const LoginPage = () => {
  const initialState = {
    user: "",
    password: "",
  };

  const {control,formState: {errors}} = useForm();

  const { user, password, onInputChange, onResetForm, formState } = useForm(initialState);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(formState);
    onResetForm();
  };

  return (
    <div className="flex">
      <div className="background-red flex-2"> </div>
      <div className="flex-2 flex justify-center items-center pr-4 pl-4 animate__animated animate__fadeIn">
        <FormLayout subtitle="Gestor de Demandas">
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            
            <TextBox
              control={control}
              name="user"
              label="Usuario"
              placeholder="Ingrese su usuario"
            />
            <input
              className="form-control"
              type="text"
              placeholder="Usuario"
              value={user}
              name="user"
              onChange={onInputChange}
            />
            <input
              className="form-control"
              type="password"
              placeholder="Contraseña"
              name="password"
              onChange={onInputChange}
              value={password}
            />
            <Button text="ingresar" btnType="submit" />
          </form>

          <div className="flex flex-col items-end primary-text">
            ¿No eres parte aún?
            <Link className="primary-text" to="/auth/register">
              Registrate
            </Link>
          </div>
        </FormLayout>
      </div>
    </div>
  );
};

import { Link, useNavigate } from "react-router";

import { FormLayout } from "./layout/FormLayout";

import "./auth.css";
import { Button } from "../../components/common/Button";
import TextBox from "../../components/common/TextBox";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginInputValidationSchema } from "@/pages/auth/validations/login";
import type { TLoginFormData } from "@/pages/auth/interfaces/types";
import { useForm } from "react-hook-form";
import { useAuthStore } from "@/store/auth/auth.store";

export const Login = () => {
  const { authenticate, } = useAuthStore();
  const state = useAuthStore((state) => state.authentication);
  const navigate = useNavigate();

  console.log(state);
  const initialState = {
    user: "",
    password: "",
  };

  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<TLoginFormData>({ resolver: zodResolver(loginInputValidationSchema) });

  // const { user, password, onInputChange, onResetForm, formState } = useForm(initialState);
  const onSubmit = ()=> {
    authenticate(initialState);
    navigate("/panel")  
    console.log(state)
  }

  return (
    <div className="flex">
      <div className="background-red flex-2"> </div>
      <div className="flex-2 flex justify-center items-center pr-4 pl-4 animate__animated animate__fadeIn">
        <FormLayout subtitle="Gestor de Demandas" login>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
            <TextBox control={control} errors={errors} name="user" label="Usuario" placeholder="Ingrese su usuario" />
            <TextBox
              control={control}
              errors={errors}
              name="password"
              label="password"
              placeholder="Ingrese su contraseña"
              type="password"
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

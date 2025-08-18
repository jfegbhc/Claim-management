import { FormLayout } from "./layout/FormLayout";

import "./auth.css";
import "../../styles/index.css";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { Button } from "../../components/common/Button";
import TextBox from "../../components/common/TextBox";
import type { TFormData } from "./interfaces/types";
import { registerFormValidationScheme } from "./validations/register";
import { zodResolver } from "@hookform/resolvers/zod";

export const Register = () => {
  const initialState = {
    name: "",
    office: "",
    email: "",
    phone: "",
    message: "",
  };

  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<TFormData>({ resolver: zodResolver(registerFormValidationScheme) });

  return (
    <div className="flex">
      <div className="background-red flex-2"> </div>
      <div className="flex-2 flex justify-center items-center pr-4 pl-4 animate__animated animate__fadeIn">
        <FormLayout subtitle="Gestor de Demandas">
          <form className="flex flex-col gap-3" onSubmit={handleSubmit(()=>console.log('hola'))}>
            <TextBox
              control={control}
              errors={errors}
              name="name"
              label="Nombre completo"
              placeholder="Ejemplo: Juan José Perez Gonzales"
            />
            <TextBox control={control} errors={errors} name="office" label="Bufete representante" />
            <TextBox control={control} errors={errors} name="email" label="correo electrónico" type="email" />
            <TextBox control={control} errors={errors} name="phone" label="Teléfono" type="email" />
            <TextBox
              control={control}
              errors={errors}
              name="description"
              label="Descripción"
              type="email"
              placeholder="Deja un mensaje para ponernos en contacto"
            />
            <Button text="Enviar" btnType="submit" />
          </form>
          <div className="flex flex-col items-end primary-text">
            ¿Ya eres parte?
            <Link className="primary-text" to="/auth/login">
              Ingresa
            </Link>
          </div>
        </FormLayout>
      </div>
    </div>
  );
};

import { FormLayout } from "./layout/FormLayout";

import "./auth.css";
import "../../styles/index.css";
import { Link } from "react-router";
import { useForm } from "../../hooks/useForm";
import { Button } from "../../components/common/Button";

export const RegisterPage = () => {
  const initialState = {
    name: "",
    office: "",
    email: "",
    phone: "",
    message: "",
  };

  const { name, office, email, phone, message, formState, onInputChange, onResetForm } = useForm(initialState);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(formState);
    onResetForm();
  };

  return (
    <div className="flex flex   ">
      <div className="background-red flex-2"> </div>
      <div className="flex-2 flex justify-center items-center pr-4 pl-4 animate__animated animate__fadeIn">
        <FormLayout subtitle="Gestor de Demandas">
          <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
            <input
              className="form-control"
              type="text"
              placeholder="Nombre completo"
              name="name"
              onChange={onInputChange}
              value={name}
            />
            <input
              className="form-control"
              type="text"
              placeholder="Bufete representante"
              name="office"
              onChange={onInputChange}
              value={office}
            />
            <input
              className="form-control"
              type="text"
              placeholder="correo electrónico"
              name="email"
              onChange={onInputChange}
              value={email}
            />
            <input
              className="form-control"
              type="text"
              placeholder="Teléfono"
              name="phone"
              onChange={onInputChange}
              value={phone}
            />
            <textarea
              className="form-control"
              rows={3}
              placeholder="Deja un mensaje para ponernos en contacto"
              name="message"
              onChange={onInputChange}
              value={message}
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

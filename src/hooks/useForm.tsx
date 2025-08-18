import { useState } from "react";

export const useForm = <T extends Record<string, any>>(initialForm: T = {} as T) => {
  const [formState, setFormState] = useState<T>(initialForm);

  const onInputChange = ({ target }: { target: HTMLInputElement | HTMLTextAreaElement }) => {
    const { name, value } = target;
    setFormState({
      ...formState,
      [name]: value,
    });
  };

  const onResetForm = () => {
    setFormState(initialForm);
  };

  return {
    ...formState,
    formState,
    onInputChange,
    onResetForm,
  };
};

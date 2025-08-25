import CheckBox from "@/components/common/CheckBox";
import DatePickerBox from "@/components/common/DatePickerBox";
import { FormContainerGrid } from "@/components/common/FormModals";
import Modal from "@/components/common/Modal";
import TextareaBox from "@/components/common/TextareaBox";
import type { TActionFormData } from "@/pages/claims-management/interfaces/types";

import { actionInputValidationScheme } from "@/pages/claims-management/validations/actions";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
interface IModalProps {
  onClose: () => void;
}
export default function ModalAdd({ onClose }: IModalProps) {
  const {
    control,
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<TActionFormData>({ resolver: zodResolver(actionInputValidationScheme) });

  const disabled = Object.entries(errors).length > 0;
  console.log(errors)
  const onSubmit = (data: TActionFormData) => {
    console.log("hola")
    console.log(data);
  };

  return (
    <Modal
      title="Nueva acción"
      showCloseIcon
      onClose={onClose}
      onPrimaryButtonClick={handleSubmit(onSubmit)}
      primaryButtonDisabled={disabled}
    >
      <FormContainerGrid className="space-y-5">
        <DatePickerBox control={control} name="demandActionDate" label="Fecha" errors={errors} />
        <TextareaBox
          control={control}
          errors={errors}
          name="demandActionDescription"
          label="Descripción"
          placeholder="Descripción de la actuación realizada"
        />
        <CheckBox control={control} errors={errors} name="isActive" label="Activo" defaultValue={true} />
      </FormContainerGrid>
    </Modal>
  );
}

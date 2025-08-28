import CheckBox from "@/components/common/CheckBox";
import DatePickerBox from "@/components/common/DatePickerBox";
import { FormContainerGrid } from "@/components/common/FormModals";
import Modal from "@/components/common/Modal";
import SwitchBox from "@/components/common/SwitchBox";
import TextareaBox from "@/components/common/TextareaBox";
import type { TActionFormData } from "@/pages/claims-management/interfaces/types";

import { actionInputValidationScheme } from "@/pages/claims-management/validations/actions";
import { useUiStore } from "@/store/auth/ui.store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
interface IModalProps {
  onClose: () => void;
}

export default function ModalEdit({ onClose }: IModalProps) {
  const [editionEnable, setEditionEnable] = useState<boolean>(false);

  const { selectedItem } = useUiStore();

  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<TActionFormData>({
    resolver: zodResolver(actionInputValidationScheme),
    // defaultValues: selectedItem as TActionFormData,
  });

  const disabled = Object.entries(errors).length > 0;

  const onSubmit = (data: TActionFormData) => {
    console.log(data);
  };

  return (
    <Modal
      title={
        editionEnable
          ? `Editar acción N° ${selectedItem?.demandActionId}`
          : `Detalle acción N° ${selectedItem?.demandActionId}`
      }
      showCloseIcon
      onClose={onClose}
      onPrimaryButtonClick={handleSubmit(onSubmit)}
      primaryButtonDisabled={disabled}
      className="w-md"
    >
      <div>
        <SwitchBox
          checked={editionEnable}
          setChecked={() => setEditionEnable(!editionEnable)}
          label="Editar"
          optional
          className="flex-row gap-5 mb-3 w-full justify-end"
        />
      </div>
      <FormContainerGrid className="space-y-5">
        <DatePickerBox
          control={control}
          name="demandActionDate"
          label="Fecha"
          errors={errors}
          defaultValue={new Date(selectedItem?.demandActionDate)}
          disabled={!editionEnable}
        />
        <TextareaBox
          control={control}
          errors={errors}
          name="demandActionDescription"
          label="Descripción"
          placeholder="Descripción de la actuación realizada"
          defaultValue={selectedItem?.demandActionDescription}
          disabled={!editionEnable}
        />
        <CheckBox
          control={control}
          errors={errors}
          name="isActive"
          label="Activo"
          defaultValue={selectedItem?.isActive}
          disabled={!editionEnable}
        />
      </FormContainerGrid>
    </Modal>
  );
}

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import ComboBox from "@/components/common/ComboBox";
import DateTimePickerBox from "@/components/common/DateTimePickerBox";
import FormLabel from "@/components/common/FormLabel";
import Modal from "@/components/common/Modal";
import { TabsBox, TabsContentBox, TabsListBox, TabsTriggerBox } from "@/components/common/TabsBox";
import TextareaBox from "@/components/common/TextareaBox";
import TextBox from "@/components/common/TextBox";
import { eventInputValidationScheme } from "@/pages/agenda/validations/event";
import { ButtonBox } from "@/components/common/ButtonBox";
import { EmailItem } from "@/pages/agenda/Components/EmailItem";
import { emailsData } from "@/pages/agenda/data/emails";
import { defaultValues } from "@/pages/agenda/data/defaultValues";
import SelectBox from "@/components/common/SelectBox";
import { Urgencies } from "@/pages/agenda/data/urgencies";
import { useUiStore } from "@/store/auth/ui.store";
import { EmailContainer } from "@/pages/agenda/Components/EmailContainer";
import type { IEmail } from "@/pages/agenda/interfaces/Email";
import type { TFormEvent } from "@/pages/agenda/interfaces/types";
import SwitchBox from "@/components/common/SwitchBox";

interface IModalProps {
  onClose: () => void;
}

export default function ModalEdit({ onClose }: IModalProps) {
  const [emailValue, setEmailValue] = useState<string | null | number>(null);

  const { addNotification, addErrorsNotification, selectedItem } = useUiStore();
  const [SelectedEmails, setSelectedEmails] = useState<IEmail[]>(selectedItem?.recipients);

  const [notSelectedEmails, setNotSelectedEmails] = useState<IEmail[]>([]);
  const [shouldValidateRecipients, setShouldValidateRecipients] = useState(false);
  const [dateIsRight, setDateIsRight] = useState<boolean>(false);
  const [editionEnable, setEditionEnable] = useState<boolean>(false);

  console.log(selectedItem);
  const {
    control,
    formState: { errors },
    handleSubmit,
    setValue,
    watch,
  } = useForm<TFormEvent>({
    resolver: zodResolver(eventInputValidationScheme),
    defaultValues: selectedItem as TFormEvent,
  });

  const startDate = watch("startDate");
  const endDate = watch("endDate");

  let buttonDisabled = Object.entries(errors).length > 0 || !dateIsRight;

  useEffect(() => {
    if (new Date(startDate).getTime() > new Date(endDate).getTime()) {
      addNotification("Error", "La fecha final no puede ser menor que la inicial", "error");
      setDateIsRight(false);
      return;
    }
    setDateIsRight(true);
  }, [startDate, endDate]);

  useEffect(() => {
    addErrorsNotification(errors, "¡ouch!, revisa el formulario");
  }, [errors]);

  useEffect(() => {
    const flatEmails = new Set(SelectedEmails.map((item) => item.email));
    const newNotSelectedEmails = emailsData.filter((item) => !flatEmails.has(item.email));
    setNotSelectedEmails([...newNotSelectedEmails]);
    setValue("recipients", [...SelectedEmails], {
      shouldValidate: shouldValidateRecipients,
      shouldDirty: true,
      shouldTouch: true,
    });
    setShouldValidateRecipients(true);
  }, [SelectedEmails]);

  const onAddEmail = () => {
    const newEmail = emailsData.find((email) => email.email === emailValue);
    setSelectedEmails([newEmail!, ...SelectedEmails]);
    setEmailValue(null);
  };

  const onDeleteEmail = (email: string) => {
    const notDeletedEmails = SelectedEmails.filter((item) => item.email != email);
    setSelectedEmails([...notDeletedEmails]);
  };

  const onSubmit = (data: TFormEvent) => {
    addNotification("Prueba", "Descripción de la prueba");
    console.log(data);
  };

  return (
    <Modal
      title={editionEnable ? "Edición de evento" : "Detalle del evento"}
      onClose={onClose}
      showCloseIcon
      className="md:w-[50vw] lg:w-[35vw]"
      onPrimaryButtonClick={handleSubmit(onSubmit)}
      primaryButtonDisabled={buttonDisabled}
      showPrimaryButton={editionEnable}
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
      <TabsBox defaultValue="general">
        <TabsListBox className="w-full">
          <TabsTriggerBox value="general" label="General" />
          <TabsTriggerBox value="recipients" label="Destinatarios" />
        </TabsListBox>
        <TabsContentBox value="general">
          <div className="space-y-3 w-full">
            <TextBox control={control} errors={errors} label="Título" name="title" disabled={!editionEnable} />
            <div className="flex flex-col space-y-3 justify-evenly">
              <DateTimePickerBox
                control={control}
                errors={errors}
                name="startDate"
                label="Inicio"
                disabled={!editionEnable}
                defaultValue={selectedItem?.startDate}
              />
              <DateTimePickerBox
                control={control}
                errors={errors}
                name="endDate"
                label="Final"
                disabled={!editionEnable}
                defaultValue={selectedItem?.endDate}
              />
            </div>
            <TextareaBox
              control={control}
              errors={errors}
              label="Descripción"
              name="description"
              defaultValue={""}
              disabled={!editionEnable}
            />
            <SelectBox
              placeholder="Selecciona la urgencia"
              control={control}
              name="urgency"
              data={Urgencies}
              label="Urgencia"
              disabled={!editionEnable}
            />
          </div>
        </TabsContentBox>
        <TabsContentBox value="recipients">
          <div className="space-y-3 w-full">
            <div className="flex items-end gap-3">
              <div className="w-full space-y-3">
                <FormLabel name="" label="Correos" />
                <ComboBox
                  value={emailValue}
                  setValue={setEmailValue}
                  data={notSelectedEmails}
                  notFoundMessage="No hay destinatario"
                  placeholder="No destinatario seleccionado"
                  displayExpression="name"
                  valueKey="email"
                  disabled={!editionEnable}
                />
              </div>
              <ButtonBox
                title="Agregar"
                variant="default"
                onClick={() => onAddEmail()}
                disabled={!emailValue && !editionEnable}
              />
            </div>
            <div className="space-y-3">
              <FormLabel name="" label="Agregados" />
              <EmailContainer>
                {SelectedEmails.map((item, index) => (
                  <EmailItem
                    key={index}
                    name={item.name}
                    email={item.email}
                    onDelete={(email) => onDeleteEmail(email)}
                    showDeleteIcon={editionEnable}
                  />
                ))}
              </EmailContainer>
            </div>
          </div>
        </TabsContentBox>
      </TabsBox>
    </Modal>
  );
}

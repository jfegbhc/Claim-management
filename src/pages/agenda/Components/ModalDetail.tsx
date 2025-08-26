import ComboBox from "@/components/common/ComboBox";
import DateTimePickerBox from "@/components/common/DateTimePickerBox";
import FormLabel from "@/components/common/FormLabel";
import { FormContainerGrid } from "@/components/common/FormModals";
import Modal from "@/components/common/Modal";
import { TabsBox, TabsContentBox, TabsListBox, TabsTriggerBox } from "@/components/common/TabsBox";
import TextareaBox from "@/components/common/TextareaBox";
import TextBox from "@/components/common/TextBox";
import { eventInputValidationScheme } from "@/pages/agenda/validations/event";
import { useUiStore } from "@/store/auth/ui.store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { ButtonBox } from "@/components/common/ButtonBox";
import { Card } from "@/components/ui/card";
import type { IEmail } from "@/pages/agenda/interfaces/Email";
import { EmailItem } from "@/pages/agenda/Components/EmailItem";
import { emailsData } from "@/pages/agenda/data/emails";

interface IModalProps {
  onClose: () => void;
}

export default function ModalDetail({ onClose }: IModalProps) {
  const [emailValue, setEmailValue] = useState<string | null | number>(null);
  const [SelectedEmails, setSelectedEmails] = useState<IEmail[]>([]);
  const [notSelectedEmails, setNotSelectedEmails] = useState<IEmail[]>([]);
  const { selectedItem } = useUiStore();

  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm({ resolver: zodResolver(eventInputValidationScheme) });

  useEffect(() => {
    const flatEmails = new Set(SelectedEmails.map((item) => item.email));
    const newNotSelectedEmails = emailsData.filter((item) => !flatEmails.has(item.email));
    setNotSelectedEmails([...newNotSelectedEmails]);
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

  return (
    <Modal title="Detalle" onClose={onClose} showPrimaryButton={false} showCloseIcon className="w-[30vw]">
      <TabsBox defaultValue="general">
        <TabsListBox className="w-full">
          <TabsTriggerBox value="general" label="General" />
          <TabsTriggerBox value="recipients" label="Destinatarios" />
        </TabsListBox>
        <TabsContentBox value="general">
          <div className="space-y-3 w-full">
            <TextBox control={control} errors={errors} label="Título" name="title" />
            <div className="flex flex-col space-y-3 justify-evenly">
              <DateTimePickerBox control={control} errors={errors} name="start" label="Inicio" />
              <DateTimePickerBox control={control} errors={errors} name="end" label="Final" />
            </div>
            <TextareaBox control={control} errors={errors} label="Descripción" name="description" />
          </div>
        </TabsContentBox>
        <TabsContentBox value="recipients">
          <div className="space-y-3 w-full">
            <div className="flex items-end gap-3 w-full">
              <div className="w-full space-y-3">
                <FormLabel name="" label="Correos" />
                <ComboBox
                  value={emailValue}
                  setValue={setEmailValue}
                  data={notSelectedEmails}
                  notFoundMessage="No hay destinario"
                  placeholder="No destinatario seleccionado"
                  displayExpression="name"
                  valueKey="email"
                />
              </div>
              <ButtonBox title="Agregar" variant="default" onClick={() => onAddEmail()} disabled={!emailValue} />
            </div>
            <div className="space-y-3">
              <FormLabel name="" label="Agregados" />
              <div className="flex flex-wrap border p-5 gap-2 justify-between rounded-2xl">
                {SelectedEmails.map((item) => (
                  <EmailItem name={item.name} email={item.email} onDelete={(email) => onDeleteEmail(email)} />
                ))}
              </div>
            </div>
          </div>
        </TabsContentBox>
      </TabsBox>
    </Modal>
  );
}

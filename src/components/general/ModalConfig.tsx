import FormLabel from "@/components/common/FormLabel";
import Modal from "@/components/common/Modal";

interface IModalProps {
  onClose: () => void;
}

export default function ModalConfig({ onClose }: IModalProps) {
  return (
    <Modal title="Configuración" onSecondaryButtonClick={onClose} className="w-md">
      <FormLabel label="Correos electrónicos"/>
      <div>Pruebas</div>
    </Modal>
  );
}

import PageTitle from "@/components/common/PageTitle";
import { PageLayout } from "../../layouts";
import { DataTable } from "@/components/ui/data-table";
import { columns } from "./components/data-table/ClaimColumns";
import { getActions, getData } from "@/pages/claims-management/data/data";
import { useUiStore } from "@/store/auth/ui.store";
import PageSubtitle from "@/components/common/PageSubtitle";
import { Button } from "@/components/ui/button";
import { actionsColumns } from "@/pages/claims-management/components/data-table/ActuationColumns";
import { DetailItem } from "@/components/common/DetailItem";
import { useState } from "react";
import ModalAdd from "@/pages/claims-management/components/modals/ModalAdd";
import ModalEdit from "@/pages/claims-management/components/modals/ModalEdit";
import { CommonSeparator } from "@/components/common/Separator";
import { productColumns } from "@/pages/claims-management/components/data-table/ProductColumns";
import { endorsementColumns } from "@/pages/claims-management/components/data-table/EndorsementColumns";
import FormLabel from "@/components/common/FormLabel";

export const Claims = () => {
  const [showActions, setShowActions] = useState<Boolean>(false);
  const [showClaim, setShowClaim] = useState<Boolean>(false);
  const [showModalAddAction, setShowModalAddAction] = useState<Boolean>(false);
  const [showModalEditAction, setShowModalEditAction] = useState<Boolean>(false);

  const { selectedItem, cleanSelectedItem } = useUiStore();

  const data = getData();
  const Claim = getActions()[0];
  const actions = Claim.demandActions;
  const endorsements = selectedItem?.endorsements;
  const products = selectedItem?.productJson;

  return (
    <PageLayout>
      <PageTitle text="Demandas" />
      <DataTable
        columns={columns}
        data={data}
        showSearchInput
        searchInputPlaceholder="Filtrar abogados"
        searchInputColumnName="lawyerFullName"
        HiddenColumns={{
          demandStatusId: false,
          courtId: false,
          lawyerId: false,
          warrantyId: false,
          branchId: false,
          codeCore: false,
        }}
        showColumnChooser
        showPagination
      />
      {selectedItem && (
        <div>
          <div className="w-full flex justify-end">
            <Button variant="outline" className="cursor-pointer" onClick={() => cleanSelectedItem()}>
              Limpiar
            </Button>
          </div>

          <PageSubtitle text={`Detalles demanda N°. ${selectedItem?.demandId}`}>
            <Button variant="outline" className="cursor-pointer" onClick={() => setShowClaim(!showClaim)}>
              {showClaim ? "Ocultar" : "Mostrar"}
            </Button>
          </PageSubtitle>
          {showClaim && (
            <div>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 animate__animated animate__fadeIn">
                <DetailItem label="Id de demanda" value={selectedItem?.demandId} />
                <DetailItem label="Id tipo de demanda" value={selectedItem?.demandTypeId} />
                <DetailItem label="Tipo de demanda" value={selectedItem?.demandTypeDescription} />
                <DetailItem label="Documento de" value={selectedItem?.demandFile} />
                <DetailItem label="Monto" value={selectedItem?.demandAmount} />
                <DetailItem label="Moneda" value={selectedItem?.currency} />
                <DetailItem label="código core" value={selectedItem?.codeCore} />
                <DetailItem label="Nombre del cliente" value={selectedItem?.clientName} />
                <DetailItem label="Id abogado" value={selectedItem?.lawyerId} />
                <DetailItem label="Abogado" value={selectedItem?.lawyerFullName} />
                <DetailItem label="Id estado" value={selectedItem?.demandStatusId} />
                <DetailItem label="Estado" value={selectedItem?.demandStatusDescription} />
                <DetailItem label="Id tribunal" value={selectedItem?.courtId} />
                <DetailItem label="Tribunal" value={selectedItem?.courtName} />
                <DetailItem label="Fecha de presentación" value={selectedItem?.demandPresentationDate} />
                <DetailItem label="Recuperado" value={selectedItem?.demandRecoveredValue} />
                <DetailItem label="Activo" value={selectedItem?.isActive ? "Sí" : "No"} />
                <DetailItem label="Fecha de creación" value={selectedItem?.dateCreated} />
                <DetailItem label="Fecha de actualización" value={selectedItem?.dateUpdated} />
                <DetailItem label="Id garantía" value={selectedItem?.warrantyId} />
                <DetailItem label="Garantía" value={selectedItem?.warrantyDescription} />
                <DetailItem label="Id sucursal" value={selectedItem?.branchId} />
                <DetailItem label="Sucursal" value={selectedItem?.branchName} />
              </div>
              <CommonSeparator />
              <FormLabel label="Avales del cliente" optional />
              <DataTable columns={endorsementColumns} data={endorsements ?? []} />
              <CommonSeparator />
              <FormLabel label="Productos de la demanda" optional />
              <DataTable columns={productColumns} data={products ?? []} />
              <div></div>
            </div>
          )}
        </div>
      )}
      {selectedItem && (
        <div>
          <PageSubtitle text={`Actuaciones demanda N°. ${selectedItem.demandId}`}>
            <Button
              variant="outline"
              className="cursor-pointer bg-primary text-white"
              onClick={() => setShowModalAddAction(true)}
            >
              Agregar
            </Button>
            <Button variant="outline" className="cursor-pointer" onClick={() => setShowActions(!showActions)}>
              {showActions ? "Ocultar" : "Mostrar"}
            </Button>
          </PageSubtitle>
          {showActions && (
            <div className="animate__animated animate__fadeIn">
              <DataTable
                columns={actionsColumns}
                data={actions ?? []}
                showSearchInput
                searchInputPlaceholder="Filtrar descripción"
                searchInputColumnName="demandActionDescription"
                showDatePicker
                datePickerColumnName="demandActionDate"
                showFooter
                showColumnChooser
                showPagination
              />
            </div>
          )}
        </div>
      )}
      {showModalAddAction && <ModalAdd onClose={() => setShowModalAddAction(false)} />}
      {selectedItem?.demandActionId && <ModalEdit onClose={() => cleanSelectedItem()} />}
    </PageLayout>
  );
};

import PageTitle from "@/components/common/PageTitle";
import { PageLayout } from "../../layouts";
import { DataTable } from "@/components/ui/data-table";
import { columns } from "./components/data-table/ClaimColumns";
import { getActions, getData } from "@/pages/claims-management/data/data";
import { useUiStore } from "@/store/auth/ui.store";
import PageSubtitle from "@/components/common/PageSubtitle";
import { Button } from "@/components/ui/button";
import { actionsColumns } from "@/pages/claims-management/components/data-table/ActuationColumns";

export const Claims = () => {
  const data = getData();
  const Claim = getActions();
  const actions = Claim[0].demandActions;

  const { claimId, cleanClaim } = useUiStore();

  return (
    <PageLayout>
      <PageTitle text="Demandas" />
      <DataTable
        columns={columns}
        data={data}
        showSearchInput
        searchInputPlaceholder="Filtrar abogados"
        searchInputColumnName="lawyerFullName"
      />
      {claimId && (
        <div>
          <PageSubtitle text={`Actuaciones demanda N°. ${claimId}`}>
            <Button variant="outline" className="cursor-pointer" onClick={() => cleanClaim()}>
              Cerrar
            </Button>
          </PageSubtitle>
          <DataTable
            columns={actionsColumns}
            data={actions ?? []}
            showSearchInput
            searchInputPlaceholder="Filtrar descripción"
            searchInputColumnName="demandActionDescription"
            showDatePicker
            datePickerColumnName="demandActionDate"
          />
        </div>
      )}
    </PageLayout>
  );
};

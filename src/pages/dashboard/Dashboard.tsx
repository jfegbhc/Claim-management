import PageTitle from "@/components/common/PageTitle";
import { PageLayout } from "../../layouts";
import { CasesByMonth } from "@/pages/dashboard/components/charts/CasesByMonth";
import { CasesByStatus } from "@/pages/dashboard/components/charts/CasesByStatus";
import { CasesByPriority } from "@/pages/dashboard/components/charts/CasesByPriority";
import { DatePicker } from "@/components/ui/date-picker";
import { useState } from "react";

export const Dashboard = () => {
  const [InitialDate,setInitialDate] = useState<Date>();
  const [FinalDate, setFinalDate] = useState<Date>();

  return (
    <PageLayout>
      <PageTitle text="Dashboard" />
      <div className="flex justify-end mt-5 gap-5">
        <DatePicker date={InitialDate} setDate={setInitialDate} label="Fecha inicial" />
        <DatePicker date={FinalDate} setDate={setFinalDate} label="Fecha final" />
      </div>
      <div className="grid grid-cols-2 gap-5 my-10">
        <CasesByStatus/>
        <CasesByPriority />
        <div className="col-span-2">
          <CasesByMonth />
        </div>
      </div>
    </PageLayout>
  );
};

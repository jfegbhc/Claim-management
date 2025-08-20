import PageTitle from "@/components/common/PageTitle";
import { PageLayout } from "../../layouts";
import { CasesByPriority } from "@/pages/dashboard/components/charts/CasesByPriority";

export const Dashboard = () => {
  return (
    <PageLayout>
      <PageTitle text="Dashboard" />
      <div className="grid grid-cols-2 grid-rows-2">
        <CasesByPriority />
      </div>
    </PageLayout>
  );
};

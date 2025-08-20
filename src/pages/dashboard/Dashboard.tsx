import PageTitle from "@/components/common/PageTitle";
import { PageLayout } from "../../layouts";
import { CasesByMonth } from "@/pages/dashboard/components/charts/CasesByMonth";
import { CasesByStatus } from "@/pages/dashboard/components/charts/CasesByStatus";
import { CasesByPriority } from "@/pages/dashboard/components/charts/CasesByPriority";

export const Dashboard = () => {
  return (
    <PageLayout>
      <PageTitle text="Dashboard"><div></div></PageTitle>
      <div className="grid grid-cols-2 gap-5 my-10">
        <CasesByStatus />
        <CasesByPriority />
        <div className="col-span-2">
          <CasesByMonth />
        </div>
      </div>
    </PageLayout>
  );
};

import { cn } from "../../lib/utils";

interface IDetailItem {
  label: string;
  className?: string;
  value: string | number;
}
export const DetailItem = ({ label, className, value }: IDetailItem) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 p-3 rounded-lg bg-[#FDFDFD] dark:bg-background-secondary-dark border border-border-primary dark:border-border-primary-dark",
        className
      )}
    >
      <p className="text-sm font-bold leading-snug break-words">{label}</p>
      <span className="text-sm text-txt-secondary dark:text-txt-tertiary-dark leading-snug break-words">{value}</span>
    </div>
  );
};

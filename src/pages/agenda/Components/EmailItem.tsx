import Icon from "@/assets/icons/Icon";
import { cn } from "@/lib/utils";
import type { IEmail } from "@/pages/agenda/interfaces/email";

interface IEmailItemProps extends IEmail {
  onDelete?: (email: string) => void;
  className?: string;
  showDeleteIcon?: boolean;
}

export function EmailItem({
  name,
  email,
  onDelete = () => {},
  className = "",
  showDeleteIcon = false,
}: IEmailItemProps) {
  return (
    <div
      className={cn(
        "flex gap-1 p-3 items-center bg-[#d6afaf] border rounded-3xl w-fit animate__animated animate__bounceIn animate__zoomIn",
        className
      )}
    >
      <p className="text-[10px] font-bold leading-snug break-words">{name + " |"}</p>
      <span className="text-[10px] text-txt-secondary dark:text-txt-tertiary-dark leading-snug break-words">
        {email}
      </span>
      {showDeleteIcon && <Icon name="x" className="w-[10px] cursor-pointer" onClick={() => onDelete(email)} />}
    </div>
  );
}

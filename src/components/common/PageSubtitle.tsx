import { cn } from "@/lib/utils";

interface IPageTitleProps {
  text: string;
  className?: string;
  children?: React.ReactNode;
}

export default function PageSubtitle({ text, className, children }: IPageTitleProps) {
  return (
    <div
      className={cn(
        "relative w-auto h-15 my-2 gap-5 flex justify-start items-center rounded-2xl overflow-hidden animate__animated animate__fadeInDown min-w-fit",
        className
      )}
    >
      <div className="bg-white h-auto w-[20%] min-w-fit z-5 rounded-lg flex items-center justify-start px-5 border">
        <h2 className="font-semibold text-2xl z-10 text-primary-txt">{text}</h2>
      </div>
      <div className="bg-primary w-full h-1 rounded-3xl"></div>
      <div className="w-auto z-5 flex gap-5">{children}</div>
    </div>
  );
}

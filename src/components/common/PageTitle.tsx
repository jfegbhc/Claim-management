import { cn } from "@/lib/utils";

interface IPageTitleProps {
  text: string;
  className?: string;
  children?:React.ReactNode;
}

export default function PageTitle({ text, className, children }: IPageTitleProps) {
  return (
    <div
      className={cn(
        "relative w-auto h-15 my-2 flex justify-start items-center rounded-2xl overflow-hidden animate__animated animate__fadeInDown min-w-fit",
        className
      )}
    >
      <div className="bg-white h-auto w-[20%] min-w-fit m-5 z-5 rounded-lg flex items-center justify-start px-5">
        <h1 className="font-bold text-3xl z-10 text-primary-txt">{text}</h1>
      </div>
      <div className="w-auto z-5">{children}</div>
      <img
        src="/images/bg-title.svg"
        className="absolute top-0 left-0 w-full h-full object-cover z-0 min-w-fit"
        alt="background"
      />
    </div>
  );
}

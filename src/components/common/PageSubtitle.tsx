import { cn } from "@/lib/utils";

interface IPageTitleProps {
  text: string;
  className?: string;
  children?:React.ReactNode;
}

export default function PageSubtitle({ text, className, children }: IPageTitleProps) {
  return (
    <div
      className={cn(
        "relative w-auto h-15 my-2 flex justify-start items-center rounded-2xl overflow-hidden animate__animated animate__fadeInDown min-w-fit",
        className
      )}
    >
      <div className="bg-white h-auto w-[20%] min-w-fit m-5 z-5 rounded-lg flex items-center justify-start px-5 border">
        <h2 className="font-semibold text-2xl z-10">{text}</h2>
      </div>
      <div className="w-auto z-5">{children}</div>
      
        <img
          src="/images/bg-title.svg"
          className="absolute left-0 w-full h-[15px] object-cover z-0 min-w-fit rounded-3xl"
          alt="background"
        />
    </div>
  );
}

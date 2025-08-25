import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import Icon from "@/assets/icons/Icon";

interface IModalProps {
  title?: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
  showSecondaryButton?: boolean;
  showPrimaryButton?: boolean;
  onPrimaryButtonClick?: () => void;
  onSecondaryButtonClick?: () => void;
  secondaryButtonText?: string;
  primaryButtonText?: string;
  primaryButtonDisabled?: boolean;
  secondaryButtonDisabled?: boolean;
  onClose?: () => void;
  showCloseIcon?: boolean;
}

const primaryButtonStyles = cva("py-2 px-4 font-semibold rounded-lg cursor-pointer border border-primary text-sm", {
  variants: {
    disabled: {
      true: "bg-disabled-btn dark:bg-disabled-btn-dark text-disabled-txt dark:text-disabled-txt-dark cursor-not-allowed border-none",
      false: "bg-primary text-white",
    },
  },
});

export default function Modal({
  title,
  subtitle,
  className,
  children,
  showSecondaryButton = true,
  showPrimaryButton = true,
  onPrimaryButtonClick,
  onSecondaryButtonClick,
  secondaryButtonText = "Cancelar",
  primaryButtonText = "Confirmar",
  onClose,
  primaryButtonDisabled,
  secondaryButtonDisabled,
  showCloseIcon,
}: IModalProps) {
  return (
    <div className="fixed top-0 left-0 flex flex-col items-center justify-center bg-black/10 w-screen h-screen">
      <section
        className={cn(
          "grid grid-rows-[65px_1fr_65px] bg-white rounded-xl shadow-sm animate__animated animate__fadeIn",
          className
        )}
      >
        <header className="flex items-center justify-between py-3 px-4 border-border-primary dark:border-background-secondary-dark">
          <div className="flex flex-col gap-1 my-1">
            <h2 className="text-md font-semibold"> {title} </h2>
            <p className="text-sm tracking-tight text-txt-secondary"> {subtitle} </p>
          </div>
          {showCloseIcon && onClose && <Icon name="x" className="cursor-pointer" onClick={onClose} />}
        </header>

        <div className="py-4 px-4">{children}</div>

        {showSecondaryButton && showPrimaryButton && (
          <footer className="flex items-center justify-between py-5 px-4">
            {showSecondaryButton && (
              <button
                className="py-2 px-4 bg-secondary text-primary rounded-lg cursor-pointer border border-primary text-sm"
                onClick={onSecondaryButtonClick || onClose}
                disabled={secondaryButtonDisabled}
              >
                {secondaryButtonText}
              </button>
            )}

            {showPrimaryButton && (
              <button
                className={primaryButtonStyles({ disabled: primaryButtonDisabled })}
                onClick={onPrimaryButtonClick}
                disabled={primaryButtonDisabled}
              >
                {primaryButtonText}
              </button>
            )}
          </footer>
        )}
      </section>
    </div>
  );
}

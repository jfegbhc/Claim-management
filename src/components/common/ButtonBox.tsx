import { Button } from "@/components/ui/button";

type btn = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";

type Props = {
  title: string;
  variant?: btn;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
};

export const ButtonBox = ({ title, variant = "default", className = "", onClick, disabled = false }: Props) => {
  return (
    <Button className={className} variant={variant} onClick={onClick} disabled={disabled}>
      {title}
    </Button>
  );
};

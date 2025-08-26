import FormErrors from "@/components/common/FormErrors";
import FormLabel from "@/components/common/FormLabel";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Controller, type FieldValues, type Control, type Path } from "react-hook-form";
import type { FieldErrors, PathValue } from "react-hook-form";

interface ITextBoxProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  defaultValue?: PathValue<T, Path<T>>;
  disabled?: boolean;
  className?: string;
  useInModal?: boolean;
  optional?: boolean;
  placeholder?: string;
  type?: string;
  readOnly?: boolean;
  errors?: FieldErrors<T>;
}

export default function TextBox<T extends FieldValues>({
  name,
  control,
  label,
  defaultValue,
  disabled = false,
  className = "",
  optional = false,
  placeholder = "",
  type = "text",
  readOnly = false,
  errors = {},
}: ITextBoxProps<T>) {
  return (
    <div className={cn(`flex flex-col relative h-auto w-full`, className)}>
      {label && <FormLabel label={label} optional={optional} name={name} />}
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        render={({ field }) => (
          <Input
            {...field}
            id={name as string}
            type={type}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
          />
        )}
      />
      <FormErrors errors={errors} name={name} />
    </div>
  );
}

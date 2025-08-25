import FormErrors from "@/components/common/FormErrors";
import FormLabel from "@/components/common/FormLabel";
import Textarea from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Controller, type FieldValues, type Control, type Path } from "react-hook-form";
import type { FieldErrors, PathValue } from "react-hook-form";

interface ITextareaProps<T extends FieldValues> {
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

export default function TextareaBox<T extends FieldValues>({
  name,
  control,
  label,
  defaultValue,
  disabled = false,
  className = "",
  optional = false,
  placeholder = "",
  errors = {},
}: ITextareaProps<T>) {
  return (
    <div className={cn(`flex flex-col relative h-auto w-full`,className)}>
      {label && (
        <FormLabel label={label} optional={optional} name={name}/>
      )}

      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        render={({ field }) => (
          <Textarea
            disabled={disabled}
            placeholder={placeholder}
            {...field}
          />
        )}
      />

      <FormErrors errors={errors} name={name}/>
    </div>
  );
}

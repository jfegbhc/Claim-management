import { Controller, type FieldValues, type Control, type Path } from "react-hook-form";
import type { FieldErrors, PathValue } from "react-hook-form";
import { cn } from "@/lib/utils";
import FormLabel from "@/components/common/FormLabel";
import FormErrors from "@/components/common/FormErrors";
import { DateTimePicker } from "@/components/ui/date-time-picker";

interface IDatePickerProps<T extends FieldValues> {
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

export default function DateTimePickerBox<T extends FieldValues>({
  name,
  control,
  label,
  defaultValue,
  className = "",
  optional = false,
  errors = {},
  disabled = false,
}: IDatePickerProps<T>) {
  return (
    <div className={cn(`flex flex-col relative h-auto w-full`, className)}>
      {label && <FormLabel label={label} optional={optional} name={name} />}

      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        render={({ field: { onChange, value } }) => (
          <DateTimePicker
            label={label}
            date={value}
            setDate={onChange}
            disabled={disabled}
            defaultValue={defaultValue}
          />
        )}
      />

      <FormErrors errors={errors} name={name} />
    </div>
  );
}


import FormErrors from "@/components/common/FormErrors";
import FormLabel from "@/components/common/FormLabel";
import { Checkbox } from "@/components/ui/checkbox";
import { Controller, type FieldValues, type Control, type Path } from "react-hook-form";
import type { FieldErrors, PathValue } from "react-hook-form";

interface ICheckBoxProps<T extends FieldValues> {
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

export default function CheckBox<T extends FieldValues>({
  name,
  control,
  label,
  defaultValue,
  disabled = false,
  className = "",
  optional = false,
  errors = {},
}: ICheckBoxProps<T>) {
  return (
    <div className={`flex flex-col relative h-auto w-full`}>
      {label && (
        <FormLabel label={label} optional={optional} name={name}/>
      )}

      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        render={({ field:{value, onChange} }) => (
            <Checkbox checked={value} onCheckedChange={onChange} className={className} disabled={disabled}  />

        )}
      />

      <FormErrors errors={errors} name={name}/>
    </div>
  );
}

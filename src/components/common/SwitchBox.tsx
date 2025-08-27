import FormErrors from "@/components/common/FormErrors";
import FormLabel from "@/components/common/FormLabel";
import { cn } from "@/lib/utils";
import { Controller, type FieldValues, type Control, type Path } from "react-hook-form";
import type { FieldErrors, PathValue } from "react-hook-form";
import { Switch } from "@/components/ui/switch";

interface ITextBoxProps<T extends FieldValues> {
  name?: Path<T>;
  control?: Control<T>;
  label?: string;
  defaultValue?: PathValue<T, Path<T>>;
  disabled?: boolean;
  className?: string;
  useInModal?: boolean;
  optional?: boolean;
  errors?: FieldErrors<T>;
  checked?: boolean;
  setChecked?: (value:boolean) => void;
}

export default function SwitchBox<T extends FieldValues>({
  name,
  control,
  label,
  defaultValue,
  disabled = false,
  className = "",
  optional = false,
  errors = {},
  checked = false,
  setChecked =()=>{},
}: ITextBoxProps<T>) {
  return (
    <div className={cn(`flex flex-col relative h-auto w-full`, className)}>
      {control && name ? (
        <>
          {label && <FormLabel label={label} optional={optional} name={name} />}
          <Controller
            name={name}
            control={control}
            defaultValue={defaultValue}
            render={({ field: { value, onChange } }) => (
              <Switch id={name as string} disabled={disabled} checked={value} onCheckedChange={onChange} />
            )}
          />
          <FormErrors errors={errors} name={name} />
        </>
      ) : (
        <>
          {label && <FormLabel label={label} optional={optional} />}
          <Switch
            checked={checked}
            onCheckedChange={() => setChecked(!checked)}
            disabled={disabled}
            defaultValue={defaultValue}
          />
        </>
      )}
    </div>
  );
}

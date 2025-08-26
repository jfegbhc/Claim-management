import FormErrors from "@/components/common/FormErrors";
import FormLabel from "@/components/common/FormLabel";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  Controller,
  type FieldValues,
  type Control,
  type Path,
  type FieldErrors,
  type PathValue,
} from "react-hook-form";

interface ISelectBoxProps<TFormValues extends FieldValues, TItem = any> {
  name: Path<TFormValues>;
  control: Control<TFormValues>;
  label?: string;
  defaultValue?: PathValue<TFormValues, Path<TFormValues>>;
  disabled?: boolean;
  className?: string;
  optional?: boolean;
  errors?: FieldErrors<TFormValues>;
  data: TItem[];
  displayExpression?: keyof TItem;
  valueKey?: keyof TItem;
  placeholder: string;
}

export default function SelectBox<TFormValues extends FieldValues, TItem = any>({
  name,
  control,
  label,
  defaultValue,
  disabled = false,
  className = "",
  optional = false,
  errors = {},
  data,
  valueKey,
  displayExpression,
  placeholder = "Selecciona una opción",
}: ISelectBoxProps<TFormValues, TItem>) {
  return (
    <div className={cn(`flex flex-col relative h-auto w-full`, className)}>
      {label && <FormLabel label={label} optional={optional} name={name} />}
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        render={({ field: { onChange, value } }) => (
          <Select onValueChange={onChange} value={value} disabled={disabled}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>{label}</SelectLabel>

                {/* Si son objetos, usa valueKey y displayExpression */}
                {typeof data[0] === "object" && valueKey && displayExpression
                  ? data.map((item, index) => (
                      <SelectItem key={index} value={String(item[valueKey])}>
                        {String(item[displayExpression])}
                      </SelectItem>
                    ))
                  : // Si son strings o simples
                    data.map((item, index) => (
                      <SelectItem key={index} value={String(item)}>
                        {String(item)}
                      </SelectItem>
                    ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        )}
      />
      <FormErrors errors={errors} name={name} />
    </div>
  );
}

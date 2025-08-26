import { UiComboBox } from "@/components/ui/combo-box";

interface IComboBoxProps {
  value: string | number | null;
  setValue: (value: IComboBoxProps["value"]) => void;
  notFoundMessage: string;
  data: Record<string, any>[];
  placeholder: string;
  displayExpression: string;
  valueKey: string | number;
}

export default function ComboBox({
  value,
  setValue,
  notFoundMessage = "",
  data = [],
  placeholder,
  displayExpression = "",
  valueKey,
}: IComboBoxProps) {
  return (
    <UiComboBox
      value={value}
      setValue={setValue}
      notFoundMessage={notFoundMessage}
      data={data}
      placeholder={placeholder}
      displayExpression={displayExpression}
      valueKey={valueKey}
    ></UiComboBox>
  );
}

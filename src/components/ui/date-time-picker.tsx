import * as React from "react";
import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface IDateTimePickerProps {
  showLabel?: boolean;
  label?: string;
  placeholder?: string;
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  disabled: boolean;
  defaultValue?: Date;
}

const onAddHours = (timeValue: string, date: Date | undefined, setDate: (date: Date | undefined) => void) => {
  if (!date) return;
  const [hours, minutes, seconds] = timeValue.split(":").map(Number);
  const newDate = new Date(date);
  newDate.setHours(hours);
  newDate.setMinutes(minutes);
  newDate.setSeconds(seconds);
  newDate.setMilliseconds(0);
  setDate(newDate);
};

export function DateTimePicker({
  showLabel = false,
  label = "",
  placeholder = "Selecciona una fecha",
  date,
  setDate,
  disabled = false,
  defaultValue = new Date(),
}: IDateTimePickerProps) {
  const [open, setOpen] = React.useState(false);
  const timeNow = defaultValue.toTimeString().slice(0, 8);

  React.useEffect(() => {
    onAddHours(timeNow, date, setDate);
  }, []);

  return (
    <div className="flex gap-4">
      <div className="flex flex-col gap-3 w-full">
        {showLabel && (
          <Label htmlFor="date-picker" className="px-1">
            {label}
          </Label>
        )}
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild disabled={disabled}>
            <Button variant="outline" id="date-picker" className="w-full justify-between font-normal">
              {defaultValue ? defaultValue.toLocaleDateString() : date ? date.toLocaleDateString() : placeholder}
              <ChevronDownIcon />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              captionLayout="dropdown"
              onSelect={(date) => {
                setDate(date);
                setOpen(false);
              }}
              disabled={disabled}
            />
          </PopoverContent>
        </Popover>
      </div>
      <div className="flex flex-col gap-3 w-auto">
        {showLabel && (
          <Label htmlFor="time-picker" className="px-1">
            Hora
          </Label>
        )}

        <Input
          type="time"
          id="time-picker"
          step="1"
          defaultValue={timeNow}
          className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
          onChange={(e) => onAddHours(e.target.value, date, setDate)}
          disabled={disabled}
        />
      </div>
    </div>
  );
}

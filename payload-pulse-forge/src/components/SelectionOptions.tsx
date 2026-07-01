
import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface SelectionOption {
  id: string;
  label: string;
}

interface SelectionOptionsProps {
  options: SelectionOption[];
  selectedOptions: string[];
  onChange: (selectedIds: string[]) => void;
  className?: string;
}

const SelectionOptions: React.FC<SelectionOptionsProps> = ({
  options,
  selectedOptions,
  onChange,
  className,
}) => {
  const toggleOption = (id: string) => {
    if (selectedOptions.includes(id)) {
      onChange(selectedOptions.filter((optionId) => optionId !== id));
    } else {
      onChange([...selectedOptions, id]);
    }
  };

  return (
    <div className={cn("flex flex-col space-y-2", className)}>
      {options.map((option) => (
        <div key={option.id} className="flex items-center space-x-2">
          <Checkbox
            id={`checkbox-${option.id}`}
            checked={selectedOptions.includes(option.id)}
            onCheckedChange={() => toggleOption(option.id)}
            className="border-security-accent/50 data-[state=checked]:bg-security-accent data-[state=checked]:border-security-accent"
          />
          <label
            htmlFor={`checkbox-${option.id}`}
            className="text-xs text-security-text cursor-pointer select-none w-full"
          >
            {option.label}
          </label>
        </div>
      ))}
    </div>
  );
};

export default SelectionOptions;

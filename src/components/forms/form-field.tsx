import { ReactNode, useId } from "react";
import { Label } from "@/components/ui/label";

interface FormFieldProps {
  label?: ReactNode;
  htmlFor?: string;
  error?: string;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function FormField({
  label,
  htmlFor,
  error,
  description,
  children,
  className = "",
}: FormFieldProps) {
  const generatedId = useId();
  const errorId = `${generatedId}-error`;

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <Label htmlFor={htmlFor} className="text-sm font-medium text-slate-700">
          {label}
        </Label>
      )}

      {children}

      {description && <p className="text-xs text-slate-500">{description}</p>}

      {error && (
        <p id={errorId} role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

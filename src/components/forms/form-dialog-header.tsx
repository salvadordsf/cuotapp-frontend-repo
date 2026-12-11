import { ReactNode } from "react";

interface FormDialogHeaderProps {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  iconContainerClassName?: string;
  className?: string;
}

export function FormDialogHeader({
  icon,
  title,
  description,
  iconContainerClassName = "size-12 rounded-xl bg-blue-50 text-blue-600",
  className = "",
}: FormDialogHeaderProps) {
  return (
    <div className={`flex items-start gap-4 ${className}`}>
      {icon && (
        <div
          className={`flex shrink-0 items-center justify-center ${iconContainerClassName}`}
        >
          {icon}
        </div>
      )}

      <div className="min-w-0 space-y-1">
        <h2 className="text-xl font-semibold tracking-tight text-slate-950">
          {title}
        </h2>

        {description && (
          <p className="text-sm leading-relaxed text-slate-500">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

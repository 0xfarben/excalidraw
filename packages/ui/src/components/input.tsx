import { forwardRef, InputHTMLAttributes, ReactNode, useId } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  containerClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      leftIcon,
      id,
      className,
      containerClassName,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <div className={["w-full", containerClassName].filter(Boolean).join(" ")}>
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-sm font-semibold text-[#35414e]"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-[#697784]">
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            aria-invalid={!!error}
            className={[
              "w-full rounded-lg border bg-white py-2.5 pr-3.5 text-sm text-[#18212b] placeholder:text-[#8c9aa6] transition-all focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-[#f4f8fb] disabled:opacity-60",
              leftIcon ? "pl-10" : "pl-3.5",
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                : "border-[#dbe5ed] hover:border-[#b9d7f5] focus:border-[#2463eb] focus:ring-[#2463eb]/20",
              className,
            ]
              .filter(Boolean)
              .join(" ")}
            {...props}
          />
        </div>

        {error ? (
          <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>
        ) : (
          hint && <p className="mt-1.5 text-xs text-[#697784]">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

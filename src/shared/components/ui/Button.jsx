import { forwardRef } from "react";
import { Loader2 } from "lucide-react";

const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      size = "md",
      isLoading = false,
      icon: Icon = null,
      iconPostion = "start",
      fullWidth = false,
      className = "",
      ...props
    },
    ref,
  ) => {
    const baseClasses = `
      inline-flex items-center justify-center 
      font-semibold  
      cursor-pointer
      transition-all duration-200 
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
      disabled:cursor-not-allowed disabled:opacity-70
    `;

    const variants = {
      primary:
        "bg-[#003366] border border-transparent text-white hover:bg-[#003366]/90",
      secondary:
        "bg-white border  border-gray-300 text-[#003366] hover:bg-gray-50",
      outline:
        "bg-transparent border border-[#003366] text-[#003366] hover:bg-[#003366]/5",
      third: "bg-[#D4AF37] text-[#003366] hover:bg-[#d9a13f]",
      ghost:
        "bg-[#F8FAFC] border border-transparent  text-[#003366] hover:bg-gray-100",
      warning:
        "bg-red-50 border border-transparent text-red-600 hover:bg-red-100/70",
    };

    const sizes = {
      sm: "px-5 py-2.5 text-sm min-h-[42px]",
      md: "px-6 py-3 text-base min-h-[48px]",
      lg: "px-8 py-4 text-lg min-h-[56px]",
    };

    const isIconOnly = Icon && !children;

    return (
      <button
        ref={ref}
        disabled={isLoading || props.disabled}
        className={`
          ${baseClasses}
          ${variants[variant]}
          ${sizes[size]}
          ${fullWidth ? "w-full" : ""}
          ${className}
        `}
        {...props}
      >
        {isLoading ? (
          <div
            className={`flex items-center gap-2 ${iconPostion === "end" ? "flex-row-reverse" : ""}`}
          >
            {children}
            {
              <div
                className={`animate-spin rounded-full h-4 w-4 border-b-2 ${variant == "primary" ? "border-white" : variant == "warning" ? "border-red-600" : "border-[#003366]"}`}
              ></div>
            }
          </div>
        ) : isIconOnly ? (
          <Icon className="w-5 h-5" />
        ) : (
          <div
            className={`flex items-center gap-2 ${iconPostion === "end" ? "flex-row-reverse" : ""}`}
          >
            {children}
            {Icon && <Icon className="w-5 h-5" />}
          </div>
        )}
      </button>
    );
  },
);

export default Button;

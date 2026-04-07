interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  type?: "button" | "submit" | "reset";
  className?: string;
  fullWidth?: boolean;
}




export function Button( buttonProps : ButtonProps){

    const {
        label,
    onClick,
    variant = "primary",
    size = "md",
    disabled = false,
    iconLeft,
    iconRight,
    type = "button",
    className = "",
    fullWidth = false,
    } = buttonProps

      
  const variantStyles = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    danger: "btn-error",
    ghost: "btn-ghost",
  }[variant];

  const sizeStyles = {
    sm: "btn-sm",
    md: "btn-md",
    lg: "btn-lg",
  }[size];

  const widthStyle = fullWidth ? "w-full" : "";

    return(<>
    <button className={`btn ${variantStyles} ${sizeStyles} ${className}`}>{label}</button></>)
}
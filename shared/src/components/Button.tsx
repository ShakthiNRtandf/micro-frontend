import type { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger";
}

export default function Button({
  children,
  variant = "primary",
  ...props
}: ButtonProps) {
  const colors = {
    primary: "#2563eb",
    secondary: "#64748b",
    danger: "#dc2626",
  };

  return (
    <button
      {...props}
      style={{
        background: colors[variant],
        color: "#fff",
        padding: "10px 20px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        ...props.style,
      }}
    >
      {children}
    </button>
  );
}

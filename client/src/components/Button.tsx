import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`px-4 py-2 rounded-xl transition hover:scale-105 bg-olive-600 cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

import React, { ButtonHTMLAttributes, FC } from "react";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "neutral" | "cell" | "restart";
};

export const Button: FC<ButtonProps> = ({
  variant = "primary",
  className,
  children,
  ...rest
}) => {
  const base = "rounded disabled:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500";
  const variants: Record<string, string> = {
    primary: "px-4 py-2 text-white bg-blue-500 hover:bg-blue-600",
    secondary: "px-4 py-2 text-white bg-green-500 hover:bg-green-600",
    neutral: "px-4 py-2 text-white bg-gray-500 hover:bg-gray-600",
    cell: "h-10 w-10 px-0 py-0 border flex items-center justify-center text-sm font-medium",
    restart: "px-4 py-2 text-white bg-indigo-600 hover:bg-indigo-700",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className || ""}`}
      {...rest}
    >
      {children}
    </button>
  );
};

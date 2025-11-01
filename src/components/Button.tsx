import React from "react";

interface ButtonBase {
  label: string;
}

type ButtonProps = ButtonBase & {
  onClick: () => void;
  variant?: "primary" | "secondary";
};

export const Button: React.FC<ButtonProps> = ({ label, onClick, variant = "primary" }) => {
  return (
    <button className={`btn ${variant}`} onClick={onClick}>
      {label}
    </button>
  );
};

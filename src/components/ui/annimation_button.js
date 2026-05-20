"use client";
import React from "react";

const AnimatedButton = ({
  children,
  onClick,
  className = "",
  variant = "primary",
  type = "button",
}) => {
  const variantClass =
    variant === "secondary" ? "btn-secondary" : "btn-primary";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`font-bold uppercase tracking-widest rounded-xl px-6 py-3 cursor-pointer flex items-center justify-center ${variantClass} ${className}`}
    >
      <span className="flex items-center justify-center gap-2">{children}</span>
    </button>
  );
};

export default AnimatedButton;

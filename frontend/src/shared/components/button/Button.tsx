import React from "react";
import "./Button.css";

interface ButtonProps {
    children: React.ReactNode;
    onClick: () => void;
    disabled?: boolean;
    variant?: "default" | "delete";
}

export default function Button({
    children,
    onClick,
    disabled = false,
    variant = "default"
}: ButtonProps) {
    return (
        <button
            type="button"
            className={`button ${variant === "delete" ? "button-delete" : ""}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}

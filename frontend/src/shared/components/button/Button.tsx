import React from "react";
import "./Button.css";

interface ButtonProps {
    children: React.ReactNode;
    onClick: () => void;
    disabled?: boolean;
    variant?: "default" | "delete";
    invisible?: boolean;
}

export default function Button({
    children,
    onClick,
    disabled = false,
    variant = "default",
    invisible = false
}: ButtonProps) {
    return (
        <button
            type="button"
            className={`button ${variant === "delete" ? "button-delete" : ""} ${invisible ? "invisible pointer-events-none" : ""}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}
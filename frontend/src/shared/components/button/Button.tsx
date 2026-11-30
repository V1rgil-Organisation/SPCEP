import React from "react";
import "./Button.css";

interface ButtonProps {
    children: React.ReactNode;
    onClick: () => void;
    disabled?: boolean;
}

export default function Button({
    children,
    onClick,
    disabled = false
}: ButtonProps) {
    return (
        <button
            type="button"
            className="button"
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}

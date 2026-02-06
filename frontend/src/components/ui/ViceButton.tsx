import React from 'react';

interface ButtonProps {
    id?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    children?: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

const ViceButton : React.FC<ButtonProps> = ({ 
    id,
    type = "button",
    disabled = false,
    className = "",
    children, 
    onClick 
    
}) => {

    return (
        <button
            id={id}
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`w-full bg-transparent text-primary-foreground rounded-md border border-muted-foreground text-md font-medium transition-colors duration-200 capitalize ${className}`}
        >
            {children}
        </button>
    );
};


export default ViceButton;
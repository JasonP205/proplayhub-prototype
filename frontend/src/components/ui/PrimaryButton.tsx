import { cn } from '@/lib/utils';
import React from 'react';

interface ButtonProps {
    id?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    children?: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

const PrimaryButton : React.FC<ButtonProps> = ({ 
    id,
    type = "button",
    disabled = false,
    className,
    children, 
    onClick 
    
}) => {

    return (
        <button
            id={id}
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={cn("w-full bg-primary text-white rounded-md text-md font-extrabold transition-colors duration-200 capitalize", className)}
        >
            {children}
        </button>
    );
};


export default PrimaryButton;
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    color?: 'primary' | 'grey' | 'red';
    size?: 'small' | 'default' | 'large';
}

export default ({ color = 'primary', size = 'default', className = '', children, ...props }: ButtonProps) => {
    const colorStyles = {
        primary: 'spark-btn-primary text-neutral-900 font-bold',
        grey: 'bg-neutral-700 hover:bg-neutral-600 text-white border border-neutral-600',
        red: 'bg-red-600 hover:bg-red-500 text-white font-bold',
    }[color];

    const sizeStyles = {
        small: 'px-3 py-1.5 text-xs',
        default: 'px-5 py-2.5 text-sm',
        large: 'px-6 py-3 text-base',
    }[size];

    return (
        <button
            className={`rounded-lg transition duration-150 inline-flex items-center justify-center ${colorStyles} ${sizeStyles} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

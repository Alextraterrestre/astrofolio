import { Button as BaseButton } from "@base-ui/react/button";
import styles from './Button.module.scss'
import React from "react";
import clsx from 'clsx';

type ButtonVariant = 'blue' | 'orange' | 'warning' | 'danger';

interface ButtonProps {
    children?: React.ReactNode;
    className?: string;
    variant?: ButtonVariant;
    onClick?: () => void;
}


export default function Button({
    children,
    className,
    variant,
    onClick,
}: ButtonProps) {

    return (
        <BaseButton
            className={clsx(styles.button,
                variant && styles[variant])}
        >{children}
        </BaseButton>
    )
}
import type React from "react";
import { cva, type VariantProps } from "class-variance-authority";

const toastVariants = cva(
  "fixed bottom-4 right-4 rounded-md px-4 py-2 text-sm font-medium shadow-lg",
  {
    variants: {
      variant: {
        success: "bg-green-500 text-white",
        error: "bg-red-500 text-white",
      },
    },
    defaultVariants: {
      variant: "success",
    },
  }
);

interface ToastProps extends VariantProps<typeof toastVariants> {
  message: string;
  className?: string;
}

const Toast: React.FC<ToastProps> = ({ message, variant, className }) => {
  return <div className={toastVariants({ variant, className })}>{message}</div>;
};

export default Toast;

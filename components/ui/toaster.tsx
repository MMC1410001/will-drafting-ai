'use client';

import { useToast } from '@/hooks/use-toast';
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast';
import { cn } from '@/lib/utils';

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        const variantClass =
          // Ensure readable contrast regardless of missing CSS variables
          props.variant === 'destructive'
            ? 'bg-red-600 text-white border-red-700'
            : 'bg-white text-[#111418] border-[#E5E7EB]';

        return (
          <Toast key={id} {...props} className={cn(variantClass)}>
            <div className="grid gap-1">
              {title && <ToastTitle className="text-inherit">{title}</ToastTitle>}
              {description && (
                <ToastDescription className="text-inherit opacity-90">
                  {description}
                </ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        );
      })}
      <ToastViewport />
    </ToastProvider>
  );
}

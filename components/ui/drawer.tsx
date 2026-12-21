"use client";

import type { ReactNode } from "react";
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { cn } from "@/lib/utils";

type DrawerProps = {
  title: ReactNode;
  description?: ReactNode;
  trigger?: ReactNode;
  triggerLabel?: string;
  triggerClassName?: string;
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  contentClassName?: string;
  bodyClassName?: string;
  dir?: "rtl" | "ltr";
};

export function Drawer({
  title,
  description,
  trigger,
  triggerLabel,
  triggerClassName,
  header,
  footer,
  children,
  open,
  defaultOpen,
  onOpenChange,
  className,
  contentClassName,
  bodyClassName,
  dir = "rtl",
}: DrawerProps) {
  return (
    <DrawerPrimitive.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      swipeDirection="down"
    >
      {trigger !== undefined && (
        <DrawerPrimitive.Trigger
          aria-label={triggerLabel}
          className={triggerClassName}
        >
          {trigger}
        </DrawerPrimitive.Trigger>
      )}
      <DrawerPrimitive.Portal>
        <DrawerPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/40 opacity-100 transition-opacity duration-300 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <DrawerPrimitive.Viewport className="fixed inset-0 z-50 flex items-end justify-center">
          <DrawerPrimitive.Popup
            dir={dir}
            className={cn(
              "flex max-h-[85dvh] w-full max-w-lg flex-col rounded-t-3xl bg-background pb-[env(safe-area-inset-bottom)] text-foreground shadow-2xl outline-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:translate-y-full data-starting-style:translate-y-full",
              className,
            )}
          >
            <DrawerPrimitive.Content
              className={cn("flex min-h-0 flex-col", contentClassName)}
            >
              <div className="shrink-0 px-4 pb-3 pt-3">
                <div
                  aria-hidden="true"
                  className="mx-auto mb-4 h-1 w-10 rounded-full bg-muted-foreground/30"
                />
                <DrawerPrimitive.Title className="mb-1 text-center text-lg font-semibold">
                  {title}
                </DrawerPrimitive.Title>
                {description && (
                  <DrawerPrimitive.Description className="mb-4 text-center text-sm text-muted-foreground">
                    {description}
                  </DrawerPrimitive.Description>
                )}
                {header}
              </div>
              <div
                className={cn(
                  "min-h-0 overflow-y-auto overscroll-contain px-2 pb-3",
                  bodyClassName,
                )}
              >
                {children}
              </div>
              {footer && <div className="shrink-0 px-4 pb-4">{footer}</div>}
            </DrawerPrimitive.Content>
          </DrawerPrimitive.Popup>
        </DrawerPrimitive.Viewport>
      </DrawerPrimitive.Portal>
    </DrawerPrimitive.Root>
  );
}

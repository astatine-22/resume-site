import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export const Tabs = TabsPrimitive.Root;

export const TabsList = React.forwardRef<React.ElementRef<typeof TabsPrimitive.List>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>>(
  ({ className, ...p }, r) => (
    <TabsPrimitive.List
      ref={r}
      className={cn("inline-flex flex-wrap gap-1 rounded-lg border border-line bg-card p-1 text-muted-foreground", className)}
      {...p}
    />
  ),
);
TabsList.displayName = "TabsList";

export const TabsTrigger = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Trigger>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>>(
  ({ className, ...p }, r) => (
    <TabsPrimitive.Trigger
      ref={r}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 data-[state=active]:bg-ink data-[state=active]:text-paper data-[state=inactive]:hover:bg-secondary/60 data-[state=inactive]:hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...p}
    />
  ),
);
TabsTrigger.displayName = "TabsTrigger";

export const TabsContent = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Content>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>>(
  ({ className, ...p }, r) => <TabsPrimitive.Content ref={r} className={cn("mt-6 focus-visible:outline-none", className)} {...p} />,
);
TabsContent.displayName = "TabsContent";

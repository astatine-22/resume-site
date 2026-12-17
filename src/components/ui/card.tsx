import * as React from "react";
import { cn } from "@/lib/utils";
const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...p }, r) => (
  <div ref={r} className={cn("rounded-xl border bg-card text-card-foreground shadow-sm", className)} {...p} />));
Card.displayName = "Card";
const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...p }, r) => (
  <div ref={r} className={cn("flex flex-col gap-1.5 p-6", className)} {...p} />));
CardHeader.displayName = "CardHeader";
const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, ...p }, r) => (
  <h3 ref={r} className={cn("font-semibold leading-none tracking-tight", className)} {...p} />));
CardTitle.displayName = "CardTitle";
const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...p }, r) => (
  <div ref={r} className={cn("p-6 pt-0", className)} {...p} />));
CardContent.displayName = "CardContent";
export { Card, CardHeader, CardTitle, CardContent };

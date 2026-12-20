import * as React from "react";
import { cn } from "@/lib/utils";
export function Button({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) { return <button className={cn("rounded-lg bg-blue-600 px-4 py-2 font-medium text-white", className)} {...props} />; }

"use client";

import { ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface ButtonExpandProps {
  text?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const ButtonExpand = ({ text = "Get started", href = "#", onClick, className = "" }: ButtonExpandProps) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex items-center justify-between gap-3 min-w-0 w-fit max-w-full py-2 pl-6 pr-2 text-sm font-medium rounded-full cursor-pointer bg-primary text-primary-foreground overflow-hidden shadow-xs transition-all duration-300 hover:shadow-md",
        className
      )}
    >
      <span className="relative z-10 flex-1 truncate transition-colors duration-500 ease-out text-primary-foreground group-hover:text-accent-foreground">
        {text}
      </span>
      <div className="relative z-10 flex items-center justify-center size-8 rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-105 shrink-0">
        <ArrowUpRight className="size-4" strokeWidth={2} />
      </div>
      <div className="absolute inset-0 z-0 overflow-hidden rounded-full pointer-events-none">
        <div className="h-full w-full rounded-full translate-x-[calc(100%-2.5rem)] transition-transform duration-500 ease-out group-hover:translate-x-0 bg-accent text-accent-foreground" />
      </div>
    </a>
  );
};

export default ButtonExpand;

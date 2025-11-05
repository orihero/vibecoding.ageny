"use client";
import React from "react";
import { cn } from "@/lib/utils";

export const BentoCard = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "group/bento hover:shadow-xl transition duration-200 p-6 bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 hover:border-blue-500/30 justify-between flex flex-col space-y-4 rounded-2xl",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-6 gap-6 max-w-6xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

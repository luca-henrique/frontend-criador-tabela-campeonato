import React, { HTMLAttributes } from "react";

export const Card: React.FC<HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <div className={`glass-card rounded-2xl p-6 ${className}`} {...props}>
      {children}
    </div>
  );
};

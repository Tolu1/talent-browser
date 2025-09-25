import React from "react";

interface EmptyStateProps {
  message: string;
  subtitle?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message, subtitle }) => (
  <div className="py-12 text-center">
    <div className="text-gray-400">{message}</div>
    {subtitle && <div className="text-sm text-gray-500 mt-1">{subtitle}</div>}
  </div>
);

export default EmptyState;

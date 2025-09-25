import React from "react";

function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col items-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="mt-4 text-gray-600">Loading</div>
      </div>
    </div>
  );
}

export default LoadingSpinner;

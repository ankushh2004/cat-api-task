import type { FC } from "react";

const SkeletonCard: FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="w-full h-64 bg-gray-300 animate-pulse"></div>
      <div className="p-4">
        <div className="h-6 bg-gray-300 animate-pulse rounded mb-3"></div>
        <div className="h-4 bg-gray-300 animate-pulse rounded mb-2"></div>
        <div className="h-4 bg-gray-300 animate-pulse rounded mb-4 w-3/4"></div>
        <div className="h-10 bg-gray-300 animate-pulse rounded"></div>
      </div>
    </div>
  );
};
export default SkeletonCard;

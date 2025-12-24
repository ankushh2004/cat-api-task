import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PaginationProps } from "../types/types";
import type { FC } from "react";

const Pagination: FC<PaginationProps> = ({
  page,
  onPrev,
  onNext,
  totalPages,
}) => {
  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <button
        onClick={onPrev}
        disabled={page === 0}
        className="flex items-center gap-2 px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        <ChevronLeft size={20} />
        Previous
      </button>
      <span className="text-gray-700 font-medium">
        Page {page + 1} of {totalPages}
      </span>
      <button
        onClick={onNext}
        disabled={page >= totalPages - 1}
        className="flex items-center gap-2 px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        Next
        <ChevronRight size={20} />
      </button>
    </div>
  );
};
export default Pagination;

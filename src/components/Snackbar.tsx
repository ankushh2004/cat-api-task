import type { FC } from "react";
import type { SnackbarProps } from "../types/types";
import { X } from "lucide-react";

const Snackbar: FC<SnackbarProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div
      className="fixed  top-4 left-5/12
      bg-red-500  text-white px-6 py-3 rounded-lg shadow-lg z-50"
    >
      <div className="flex items-center gap-3">
        <span>{message}</span>
        <button onClick={onClose} className="text-white font-bold">
          <X size={18} />
        </button>
      </div>
    </div>
  );
};
export default Snackbar;

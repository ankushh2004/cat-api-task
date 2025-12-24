import { X } from "lucide-react";
import type { FC } from "react";
import type { ModalProps } from "../types/types";

const Modal: FC<ModalProps> = ({ cat, onClose }) => {
  if (!cat) return null;

  const breed = cat.name;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white mt-10 rounded-xl max-w-4xl w-full max-h-[80vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-gray-100 z-10 transition-colors"
          >
            <X size={20} className="text-gray-700" />
          </button>
          <img
            src={cat.imageUrl}
            alt={breed || "Cat"}
            className="w-full h-96 object-cover rounded-t-xl"
          />
        </div>
        <div className="p-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            {breed || "Unknown Breed"}
          </h2>

          {cat?.description && (
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Description
              </h3>
              <p className="text-gray-600 leading-relaxed">{cat.description}</p>
            </div>
          )}

          {cat?.origin && (
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Origin
              </h3>
              <p className="text-gray-600">{cat.origin}</p>
            </div>
          )}

          {cat?.temperament && (
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Temperament
              </h3>
              <p className="text-gray-600">{cat.temperament}</p>
            </div>
          )}

          {cat?.wikipediaUrl && (
            <div>
              <a
                href={cat.wikipediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                View on Wikipedia
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;

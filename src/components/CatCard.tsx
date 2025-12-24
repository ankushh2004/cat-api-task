import type { FC } from "react";
import type { CatCardProps } from "../types/types";

const CatCard: FC<CatCardProps> = ({ cat, onViewMore }) => {
  const breed = cat.name;
  const description = cat.description || "No description available";
  const truncated =
    description.length > 100
      ? description.substring(0, 100) + "..."
      : description;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img
        src={cat.imageUrl}
        alt={breed}
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2">
          {breed || "Unknown Breed"}
        </h3>
        <p className="text-gray-600 text-sm mb-4">{truncated}</p>
        <button
          onClick={() => onViewMore(cat)}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          View More
        </button>
      </div>
    </div>
  );
};

export default CatCard;

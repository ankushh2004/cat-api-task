import { Cat } from "lucide-react";
import type { FC } from "react";
import type { NavbarProps } from "../types/types";

const Navbar: FC<NavbarProps> = ({ breeds, selectedBreed, onBreedChange }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Cat className="text-blue-500" size={32} />
          <h1 className="text-md sm:text-xl font-bold text-gray-800">
            Cat Explorer
          </h1>
        </div>

        <select
          value={selectedBreed}
          onChange={(e) => onBreedChange(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Breeds</option>

          {breeds.map((breed) => (
            <option key={breed} value={breed}>
              {breed}
            </option>
          ))}
        </select>
      </div>
    </nav>
  );
};

export default Navbar;

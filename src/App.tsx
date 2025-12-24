import { useEffect, useState, type FC } from "react";
import Navbar from "./components/Navbar";
import SkeletonCard from "./components/Skeleton";
import CatCard from "./components/CatCard";
import Pagination from "./components/Pagination";
import Modal from "./components/CatModal";
import Snackbar from "./components/Snackbar";
import { useGetTasksQuery } from "./api/apiSlice";
import type { CleanedCat } from "./types/types";

const App: FC = () => {
  // ------------------ States -------------------------
  const [filteredCats, setFilteredCats] = useState<CleanedCat[]>([]);
  const [selectedCat, setSelectedCat] = useState<CleanedCat | null>(null);
  const [selectedBreed, setSelectedBreed] = useState<string>("");
  const [showError, setShowError] = useState<boolean>();
  const [page, setPage] = useState<number>(0);

  // ------------------ Api Query ----------------------
  const { data: catData, isLoading, isError } = useGetTasksQuery();
  // console.log(useGetTasksQuery());

  // ------------- Extracting unique cat breeds for filter ----------------------
  const uniqueCatBreeds = Array.from(
    new Set(catData?.map((cat) => cat.name).filter(Boolean))
  ).sort();

  // ------------------ Filter cats when breed name changes ----------------------
  useEffect(() => {
    if (!catData) return;

    if (selectedBreed === "") {
      setFilteredCats(catData);
    } else {
      const filteredCat = catData.filter((cat) => cat.name === selectedBreed);
      setFilteredCats(filteredCat);
      // console.log(filteredCat);
    }
    setPage(0);
  }, [selectedBreed, catData]);

  console.log(`Filtered cat:${filteredCats}`);

  useEffect(() => {
    if (isError) {
      setShowError(true);
    }
  }, [isError]);

  // ------------------- Pagination logic --------------------------
  const itemsPerPage = 12;
  const startIndex = page * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCats = filteredCats.slice(startIndex, endIndex);
  // console.log(currentCats);

  const totalPages = Math.ceil(filteredCats.length / itemsPerPage);

  // -------------------- Handlers -----------------------------
  const handleBreedChange = (breedName: string): void => {
    setSelectedBreed(breedName);
    // console.log(breedName);
  };

  const handlePrev = (): void => {
    if (page > 0) setPage(page - 1);
  };

  const handleNext = (): void => {
    if (page < totalPages - 1) setPage(page + 1);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar
        breeds={uniqueCatBreeds}
        selectedBreed={selectedBreed}
        onBreedChange={handleBreedChange}
      />

      <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(12)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <>
            {currentCats.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentCats.map((cat, index) => (
                    <CatCard
                      key={index}
                      cat={cat}
                      onViewMore={(selectedCat) => setSelectedCat(selectedCat)}
                    />
                  ))}
                </div>
                <Pagination
                  page={page}
                  onPrev={handlePrev}
                  onNext={handleNext}
                  totalPages={totalPages}
                />
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  No cats found for this breed
                </p>
              </div>
            )}
          </>
        )}
      </div>

      <Modal cat={selectedCat} onClose={() => setSelectedCat(null)} />
      {showError && (
        <Snackbar
          message={"Failed to load cats!"}
          onClose={() => setShowError(!showError)}
        />
      )}
    </div>
  );
};

export default App;

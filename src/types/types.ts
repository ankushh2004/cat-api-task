export interface CleanedCat {
  imageUrl: string;
  name: string;
  description: string;
  temperament: string;
  origin: string;
  wikipediaUrl: string;
}

export interface CatBreedArray {
  name: string;
  description: string;
  temperament: string;
  origin: string;
  wikipedia_url: string;
  [key: string]: unknown;
}

export interface CatData {
  id: string;
  url: string;
  width: number;
  height: number;
  breeds: CatBreedArray[];
}

export interface NavbarProps {
  breeds: string[];
  selectedBreed: string;
  onBreedChange: (breedName: string) => void;
}

export interface CatCardProps {
  cat: CleanedCat;
  onViewMore: (cat: CleanedCat) => void;
}

export interface ModalProps {
  cat: CleanedCat | null;
  onClose: () => void;
}

export interface PaginationProps {
  page: number;
  onPrev: () => void;
  onNext: () => void;
  totalPages: number;
}

export interface SnackbarProps {
  message: string;
  onClose: () => void;
}

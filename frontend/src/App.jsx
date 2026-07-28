import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import DatasetList from "./components/DatasetList";
import DatasetDetailsModal from "./components/DatasetDetailsModal";
import { fetchDatasets, fetchDatasetById } from "./services/api";

function App() {
  // Search + filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");

  // Dataset list state
  const [datasets, setDatasets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Selected dataset (for the details modal) state
  const [selectedDataset, setSelectedDataset] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  // Re-fetch datasets whenever the search term or category changes.
  // A small debounce avoids firing a request on every single keystroke.
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadDatasets();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, category]);

  const loadDatasets = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await fetchDatasets({ q: searchTerm, category });
      setDatasets(response.data);
    } catch (err) {
      setError(err.message || "Failed to load datasets. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectDataset = async (dataset) => {
    setIsDetailsOpen(true);
    setIsDetailsLoading(true);
    setDetailsError("");
    setSelectedDataset(null);

    try {
      const response = await fetchDatasetById(dataset._id);
      setSelectedDataset(response.data);
    } catch (err) {
      setDetailsError(err.message || "Failed to load dataset details.");
    } finally {
      setIsDetailsLoading(false);
    }
  };

  const handleCloseDetails = () => {
    setIsDetailsOpen(false);
    setSelectedDataset(null);
    setDetailsError("");
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <h1 className="text-xl font-bold text-slate-900">StatsUSA Dataset Explorer</h1>
          <p className="mt-1 text-sm text-slate-500">
            Discover and explore datasets across demographics, healthcare, education, housing, and economics.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {/* Search + Filter controls */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <CategoryFilter value={category} onChange={setCategory} />
        </div>

        {!isLoading && !error && (
          <p className="mb-3 text-sm text-slate-500">
            {datasets.length} dataset{datasets.length !== 1 ? "s" : ""} found
          </p>
        )}

        <DatasetList
          datasets={datasets}
          isLoading={isLoading}
          error={error}
          onSelectDataset={handleSelectDataset}
        />
      </main>

      {isDetailsOpen && (
        <DatasetDetailsModal
          dataset={selectedDataset}
          isLoading={isDetailsLoading}
          error={detailsError}
          onClose={handleCloseDetails}
        />
      )}
    </div>
  );
}

export default App;

import DatasetCard from "./DatasetCard";
import Loader from "./Loader";
import EmptyState from "./EmptyState";

function DatasetList({ datasets, isLoading, error, onSelectDataset }) {
  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <EmptyState
        title="Something went wrong"
        message={error}
        icon="error"
      />
    );
  }

  if (datasets.length === 0) {
    return (
      <EmptyState
        title="No datasets found"
        message="Try adjusting your search or category filter."
        icon="empty"
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {datasets.map((dataset) => (
        <DatasetCard key={dataset._id} dataset={dataset} onSelect={onSelectDataset} />
      ))}
    </div>
  );
}

export default DatasetList;

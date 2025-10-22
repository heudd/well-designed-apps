function PokemonGridSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
      {Array.from({ length: 20 }).map((_, index) => (
        <div key={index} className="card bg-white shadow-md border border-gray-200">
          <div className="card-body items-end text-center px-4 pt-4 pb-2">
            <div className="skeleton h-3 w-8"></div>
          </div>
          <figure className="px-6">
            <div className="skeleton w-24 h-24"></div>
          </figure>
          <div className="card-body items-center text-center px-4 pt-2 pb-4">
            <div className="skeleton h-4 w-16"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PokemonGridSkeleton;

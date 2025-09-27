const movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { id: 2, title: "The Dark Knight", genre: "Action", rating: 9.0 },
  { id: 3, title: "Interstellar", genre: "Adventure", rating: 8.6 },
  { id: 4, title: "Parasite", genre: "Thriller", rating: 8.6 },
  { id: 5, title: "The Matrix", genre: "Sci-Fi", rating: 8.7 },
];

export default function MoviesPage() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-center mb-6">
        🎥 Recommended Movies
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="p-4 border rounded-lg shadow bg-white hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">{movie.title}</h3>
            <p className="text-gray-600">Genre: {movie.genre}</p>
            <p className="text-yellow-600 font-bold">⭐ {movie.rating}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

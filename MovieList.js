import MovieCard from "./MovieCard";

function MovieList(props) {
  const { movies, addStars, decreseStar, toggleFav, toggleCart } = props;

  return (
    <div className="main">
      {movies.map((movie, index) => (
        <MovieCard
          movies={movie}
          addStars={addStars}
          decreseStar={decreseStar}
          toggleFav={toggleFav}
          toggleCart={toggleCart}
          key={index}
        />
      ))}
    </div>
  );
}

export default MovieList;

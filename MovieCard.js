function MovieCard(props) {
  const { movies, decreseStar, addStars, toggleFav, toggleCart } = props;
  const { title, plot, poster, price, rating, stars, fav, cart } = props.movies;
  return (
    <div className="movie-card">
      <div className="left">
        <img src={poster} alt="poster" />
      </div>
      <div className="right">
        <div className="title">{title}</div>
        <div className="plot">{plot}</div>
        <div className="price">Rs.{price}</div>
        <div className="footer">
          <div className="rating">{rating}</div>
          <div className="star-dis">
            star
            <img
              src="https://cdn-icons-png.flaticon.com/128/1828/1828899.png"
              alt="decrease"
              className="str-btn"
              onClick={() => decreseStar(movies)}
            />
            <img
              src="https://cdn-icons-png.flaticon.com/128/477/477406.png"
              alt="star"
              className="stars"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/128/1828/1828919.png"
              alt="increse"
              className="str-btn"
              onClick={() => addStars(movies)}
            />
            <span className="starCount">{stars}</span>
          </div>

          <button
            className={fav ? "unfavourite-btn" : "favourite-btn"}
            onClick={() => toggleFav(movies)}
          >
            {fav ? "unfavourite" : "favourite"}
          </button>

          <button
            className={cart ? "unfavourite-btn" : "cart-btn"}
            onClick={() => toggleCart(movies)}
          >
            {cart ? "Remove from cart" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;

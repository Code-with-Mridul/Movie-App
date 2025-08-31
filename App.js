import React from "react";
import MovieList from "./MovieList";
import Navbar from "./Navbar";
import { movies } from "./MoviesData";

class App extends React.Component {
  constructor() {
    super();
    this.state = {
      movies: movies,
      cartCount: 0,
    };
  }

  handleInStar = (movie) => {
    const { movies } = this.state;

    const mid = movies.indexOf(movie);

    if (movies[mid].stars >= 5) {
      return;
    }

    movies[mid].stars += 0.5;

    this.setState({
      movies: movies,
    });
  };

  handledecreseStar = (movie) => {
    const { movies } = this.state;

    const mid = movies.indexOf(movie);

    if (movies[mid].stars <= 0) {
      return;
    }

    movies[mid].stars -= 0.5;

    this.setState({
      movies: movies,
    });
  };

  handletoggleFav = (movie) => {
    const { movies } = this.state;
    const mid = movies.indexOf(movie);
    movies[mid].fav = !movies[mid].fav;

    this.setState({
      movies,
    });
  };

  handletoggleCart = (movie) => {
    let { movies,cartCount } = this.state;
    const mid = movies.indexOf(movie);
    movies[mid].cart = !movies[mid].cart;
    console.log(movies[mid].cart);

    if (movies[mid].cart) {
      cartCount = cartCount + 1;
    } else {
      cartCount -= 1; 
    }
      this.setState({
        movies,
        cartCount
      });
    
    console.log(cartCount);
  };

  render() {
    const { movies,cartCount } = this.state;
    return (
      <>
        <Navbar cartCount={cartCount} />
        <h1>Movie App</h1>
        <MovieList
          movies={movies}
          addStars={this.handleInStar}
          decreseStar={this.handledecreseStar}
          toggleFav={this.handletoggleFav}
          toggleCart={this.handletoggleCart}
        />
      </>
    );
  }
}

export default App;

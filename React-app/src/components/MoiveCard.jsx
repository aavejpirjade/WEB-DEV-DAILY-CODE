function MovieCard({ title, year, rating }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        margin: "10px",
        borderRadius: "10px",
      }}
    >
      <h2>{title}</h2>
      <p>Year: {year}</p>
      <p>Rating: ⭐ {rating}</p>
    </div>
  );
}

export default MovieCard;
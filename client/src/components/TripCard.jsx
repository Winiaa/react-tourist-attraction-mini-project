function TripCard({ trip, onTagClick }) {
  function handleCopyLink() {
    navigator.clipboard.writeText(trip.url);
  }

  return (
    <div className="trip-card">

      {/* Large photo */}
      <img
        className="main-photo"
        src={trip.photos[0]}
        alt={trip.title}
      />

      <div className="trip-content">

        {/* Title */}
        <h2>
          <a href={trip.url} target="_blank" rel="noopener noreferrer">
            {trip.title}
          </a>
        </h2>

        {/* Description */}
        <p>{trip.description.slice(0, 100)}</p>

        {/* Read more */}
        <a href={trip.url} target="_blank" rel="noopener noreferrer">
          อ่านต่อ
        </a>

        {/* Categories */}
        <div className="trip-tags">
          หมวด{" "}

          {trip.tags.map((tag) => (
            <span
              key={tag}
              onClick={() => onTagClick(tag)}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Three small photos */}
        <div className="small-photos">
          {trip.photos.slice(1, 4).map((photo) => (
            <img key={photo} src={photo} alt={trip.title} />
          ))}
        </div>

      </div>

      {/* Copy button - outside trip-content */}
      <button
        className="copy-button"
        onClick={handleCopyLink}
        aria-label="Copy trip link"
      >
        🔗
      </button>

    </div>
  );
}

export default TripCard;
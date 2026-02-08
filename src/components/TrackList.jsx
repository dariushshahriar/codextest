export default function TrackList({ tracks }) {
  return (
    <section className="track-list">
      <h2>ترک‌های محبوب</h2>
      <div className="track-table">
        {tracks.map((track, index) => (
          <article key={track.id} className="track-row">
            <span>{index + 1}</span>
            <div>
              <h3>{track.title}</h3>
              <p>{track.artist}</p>
            </div>
            <span>{track.duration}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

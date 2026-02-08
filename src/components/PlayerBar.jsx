export default function PlayerBar({ currentTrack }) {
  return (
    <footer className="player-bar">
      <div>
        <strong>{currentTrack?.title ?? 'هیچ ترک فعالی وجود ندارد'}</strong>
        <p>{currentTrack?.artist ?? '...'}</p>
      </div>
      <button type="button">پخش / توقف</button>
    </footer>
  );
}

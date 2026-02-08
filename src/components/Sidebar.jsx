export default function Sidebar({ playlists }) {
  return (
    <aside className="sidebar">
      <h2>کتابخانه</h2>
      <ul>
        {playlists.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </aside>
  );
}

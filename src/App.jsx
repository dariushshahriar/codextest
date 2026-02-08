import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import TrackList from './components/TrackList';
import PlayerBar from './components/PlayerBar';
import LoginForm from './components/LoginForm';
import { getPlaylists, getTopTracks } from './services/api';

const fallbackTracks = [
  { id: 't1', title: 'Track One', artist: 'Artist A', duration: '3:20' },
  { id: 't2', title: 'Track Two', artist: 'Artist B', duration: '4:10' }
];

const fallbackPlaylists = [
  { id: 'p1', name: 'Daily Mix' },
  { id: 'p2', name: 'Chill Hits' }
];

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('melodigram_token'));
  const [tracks, setTracks] = useState(fallbackTracks);
  const [playlists, setPlaylists] = useState(fallbackPlaylists);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    async function loadData() {
      try {
        const [tracksData, playlistsData] = await Promise.all([
          getTopTracks(),
          getPlaylists()
        ]);
        setTracks(tracksData.items ?? fallbackTracks);
        setPlaylists(playlistsData.items ?? fallbackPlaylists);
      } catch (err) {
        setError('اتصال به API موزیک برقرار نشد؛ داده پیش‌فرض نمایش داده می‌شود.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [token]);

  function handleLogout() {
    localStorage.removeItem('melodigram_token');
    setToken('');
    setError('');
    setTracks(fallbackTracks);
    setPlaylists(fallbackPlaylists);
  }

  if (!token) {
    return <LoginForm onAuthenticated={setToken} />;
  }

  return (
    <div className="app-layout">
      <Sidebar playlists={playlists} />
      <main className="main-content">
        <header className="main-header">
          <div>
            <h1>SpotiLike</h1>
            <p>نسخه اولیه اپ موزیک با ساختار مشابه اسپاتیفای</p>
          </div>
          <button className="logout-btn" type="button" onClick={handleLogout}>
            خروج
          </button>
        </header>

        {loading ? <p>در حال بارگذاری...</p> : <TrackList tracks={tracks} />}
        {error && <p className="error">{error}</p>}
      </main>
      <PlayerBar currentTrack={tracks[0]} />
    </div>
  );
}

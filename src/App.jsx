import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Gallery from './pages/Gallery';
import AdminInventory from './pages/AdminInventory';
import Favorites from './pages/Favorites'; // Реалізуйте аналогічно галереї, але фільтруйте через хук

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '1rem', borderBottom: '1px solid #ddd', display: 'flex', gap: '20px' }}>
        <Link to="/">Галерея</Link>
        <Link to="/favorites">Улюблені</Link>
        <Link to="/admin">Адмін-панель</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/admin" element={<AdminInventory />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </BrowserRouter>
  );
}
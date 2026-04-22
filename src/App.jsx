import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Gallery from './pages/Gallery';
import AdminInventory from './pages/AdminInventory';
import AdminInventoryCreate from './pages/AdminInventoryCreate';
import AdminInventoryEdit from './pages/AdminInventoryEdit';
import AdminInventoryDetails from './pages/AdminInventoryDetails';
import Favorites from './pages/Favorites';

function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '20px', padding: '20px', background: '#fff', borderBottom: '1px solid #ddd' }}>
        <Link to="/">🏪 Галерея</Link>
        <Link to="/favorites">❤️ Улюблені</Link>
        <Link to="/admin">⚙️ Адмінка</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/admin" element={<AdminInventory />} />
        <Route path="/admin/create" element={<AdminInventoryCreate />} />
        <Route path="/admin/edit/:id" element={<AdminInventoryEdit />} />
        <Route path="/admin/details/:id" element={<AdminInventoryDetails />} />
        {/* Додай маршрути для Create та Edit самостійно */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
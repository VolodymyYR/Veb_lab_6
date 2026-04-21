import { useEffect, useState } from 'react';
import { inventoryApi } from '../services/inventoryApi';
import { Link } from 'react-router-dom';
import { Trash2, Edit, Plus } from 'lucide-react';
import styles from './AdminInventory.module.css';

export default function AdminInventory() {
  const [items, setItems] = useState([]);

  const fetchItems = () => {
    inventoryApi.getAll().then(res => setItems(res.data)).catch(console.error);
  };

  useEffect(() => { fetchItems(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Видалити цей елемент?")) {
      await inventoryApi.delete(id);
      fetchItems();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Адмін-панель</h1>
        <Link to="/admin/create" className={styles.btnCreate}><Plus size={18}/> Додати</Link>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Фото</th>
            <th className={styles.th}>Назва</th>
            <th className={styles.th}>Дії</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td className={styles.td}><img src={item.photo_url} className={styles.img} alt=""/></td>
              <td className={styles.td}>{item.inventory_name}</td>
              <td className={styles.td}>
                <button onClick={() => handleDelete(item.id)} className={styles.btnDelete}><Trash2 size={18}/></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
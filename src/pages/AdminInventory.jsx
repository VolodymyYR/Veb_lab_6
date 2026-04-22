import { useEffect, useState, useCallback } from 'react';
import { inventoryApi } from '../services/inventoryApi';
import { Link } from 'react-router-dom';
import { Trash2, Edit, Plus, Eye } from 'lucide-react';
import styles from './AdminInventory.module.css';

export default function AdminInventory() {
  const [items, setItems] = useState([]);

  const loadItems = useCallback(async () => {
    try {
      const res = await inventoryApi.getAll();
      setItems(res.data);
    } catch (err) {
        console.error("Деталі помилки:", err); // Це прибере помилку ESLint про невикористану змінну
        alert("Помилка завантаження");
    }
  }, []); // Порожній масив тут означає, що функція створиться один раз

  useEffect(() => {
    const fetchItems = async () => {
        await loadItems();
    };
    fetchItems();
    }, [loadItems]);

  const handleDelete = async (id) => {
    if (window.confirm("Ви впевнені, що хочете видалити цей об'єкт?")) {
      await inventoryApi.delete(id);
      loadItems();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Управління складом</h1>
        <Link to="/admin/create" className="btn-primary"> + Додати товар </Link>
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
              <td className={styles.td}><img src={item.photo_url} className={styles.imgPreview} /></td>
              <td className={styles.td}>{item.inventory_name}</td>
              <td className={styles.td}>
                <div className={styles.actions}>
                  <Link to={`/admin/details/${item.id}`}><Eye size={18}/></Link>
                  <Link to={`/admin/edit/${item.id}`} className={styles.btnEdit}><Edit size={18}/></Link>
                  <button onClick={() => handleDelete(item.id)} className={styles.btnDelete}><Trash2 size={18}/></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
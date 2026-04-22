import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';
import styles from './Form.module.css'; // Використовуємо твої стилі

export default function AdminInventoryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    inventoryApi.getById(id)
      .then(res => {
        setItem(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Помилка при завантаженні деталей:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className={styles.formContainer}>Завантаження...</div>;
  if (!item) return <div className={styles.formContainer}>Товар не знайдено</div>;

  return (
    <div className={styles.formContainer}>
      <button onClick={() => navigate(-1)} className={styles.submitBtn} style={{background: '#6c757d', marginBottom: '20px'}}>
        ← Назад
      </button>

      <h2>Деталі інвентаря #{id}</h2>

      <div className="border p-6 rounded-lg shadow-sm bg-white">
        <div className="mb-4">
          <strong className="block text-gray-700">Назва:</strong>
          <p className="text-xl">{item.inventory_name || 'Без назви'}</p>
        </div>

        <div className="mb-4">
          <strong className="block text-gray-700">Опис:</strong>
          <p className="text-gray-600">{item.description || 'Опис відсутній'}</p>
        </div>

        {item.image_url && (
          <div className="mb-6">
            <strong className="block text-gray-700 mb-2">Фото:</strong>
            <img 
              src={item.image_url} 
              alt={item.inventory_name} 
              style={{ maxWidth: '100%', borderRadius: '8px', height: 'auto' }} 
            />
          </div>
        )}

        <div className="flex gap-4 mt-6">
          <Link 
            to={`/admin/edit/${id}`} 
            className={styles.submitBtn} 
            style={{ textDecoration: 'none', textAlign: 'center' }}
          >
            Редагувати
          </Link>
        </div>
      </div>
    </div>
  );
}
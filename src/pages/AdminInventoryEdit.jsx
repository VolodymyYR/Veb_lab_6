import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';
import styles from './Form.module.css';

export default function AdminInventoryEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  // Початковий стан з порожніми рядками — це правильно
  const [data, setData] = useState({ inventory_name: '', description: '' });
  const [newPhoto, setNewPhoto] = useState(null);

  useEffect(() => {
    inventoryApi.getById(id).then(res => {
      // ГАРАНТУЄМО, що в state потраплять рядки, а не null
      setData({
        inventory_name: res.data.inventory_name || '',
        description: res.data.description || ''
      });
    });
  }, [id]);

  const handleUpdateText = async (e) => {
    e.preventDefault();
    try {
      await inventoryApi.updateText(id, data);
      alert("Дані оновлено!");
    } catch (err) {
        console.error(err);
      alert("Помилка при оновленні тексту");
    }
  };

  const handleUpdatePhoto = async () => {
    if (!newPhoto) return;
    try {
      await inventoryApi.updatePhoto(id, newPhoto);
      alert("Фото оновлено!");
      navigate('/admin');
    } catch (err) {
        console.error(err);
      alert("Помилка при завантаженні фото");
    }
  };

  return (
    <div className={styles.formContainer}>
      <h2>Редагування #{id}</h2>
      
      <form onSubmit={handleUpdateText} className="mb-8 border-b pb-8">
        <h3>Текстова інформація</h3>
        <div className={styles.group}>
          <label>Назва:</label>
          <input 
            className={styles.input} 
            // Використовуємо || '' про всяк випадок
            value={data.inventory_name || ''} 
            onChange={e => setData({...data, inventory_name: e.target.value})} 
          />
        </div>
        <div className={styles.group}>
          <label>Опис:</label>
          <textarea 
            className={styles.textarea} 
            value={data.description || ''} 
            onChange={e => setData({...data, description: e.target.value})} 
          />
        </div>
        <button type="submit" className={styles.submitBtn}>Оновити текст</button>
      </form>

      <div className="mt-8">
        <h3>Змінити фото</h3>
        <input type="file" onChange={e => setNewPhoto(e.target.files[0])} />
        <button 
          onClick={handleUpdatePhoto} 
          className={styles.submitBtn} 
          style={{background: '#007bff', marginTop: '10px'}}
        >
          Завантажити нове фото
        </button>
      </div>
    </div>
  );
}
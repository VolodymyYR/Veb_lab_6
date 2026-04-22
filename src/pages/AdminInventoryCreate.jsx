import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';
import styles from './Form.module.css';

export default function AdminInventoryCreate() {
  const [formData, setFormData] = useState({ inventory_name: '', description: '' });
//   const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.inventory_name) return alert("Заповніть обов'язкові поля!");

    // ЗАМІСТЬ FormData створюємо звичайний об'єкт
    const payload = {
    inventory_name: formData.inventory_name,
    description: formData.description,
    photo_url: "https://loremflickr.com/400/400/tools" // ТУТ МАЄ БУТИ photo_url, а не image_url
    };

    try {
      // Передаємо payload як звичайний об'єкт
      await inventoryApi.create(payload); 
      navigate('/admin');
    } catch (err) {
      console.error("Деталі помилки:", err);
      alert("Помилка завантаження. Перевірте, чи працює json-server.");
    }
  };

  return (
    <div className={styles.formContainer}>
      <h2>Додати новий інвентар</h2>
      <form onSubmit={handleSubmit}>
        <div className={styles.group}>
          <label className={styles.label}>Назва *</label>
          <input 
            className={styles.input} 
            type="text" 
            onChange={e => setFormData({...formData, inventory_name: e.target.value})} 
            required 
          />
        </div>
        <div className={styles.group}>
          <label className={styles.label}>Опис</label>
          <textarea 
            className={styles.textarea} 
            onChange={e => setFormData({...formData, description: e.target.value})} 
          />
        </div>
        <div className={styles.group}>
          <label className={styles.label}>Фото (буде збережено посилання)</label>
          <input 
            type="file" 
            accept="image/*" 
            // onChange={e => setFile(e.target.files[0])} 
          />
        </div>
        <button type="submit" className={styles.submitBtn}>Зберегти</button>
      </form>
    </div>
  );
}
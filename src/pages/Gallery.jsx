import { useEffect, useState } from 'react';
import { inventoryApi } from '../services/inventoryApi';
import useFavorites from '../hooks/useFavorites';
import { Heart } from 'lucide-react';
import styles from './Gallery.module.css';

export default function Gallery() {
  const [items, setItems] = useState([]);
  const { toggleFavorite, isFav } = useFavorites();

  useEffect(() => {
    inventoryApi.getAll().then(res => setItems(res.data));
  }, []);

  return (
    <div className={styles.grid}>
      {items.map(item => (
        <div key={item.id} className={styles.card}>
          <button className={styles.favBtn} onClick={() => toggleFavorite(item)}>
            <Heart fill={isFav(item.id) ? "red" : "none"} color={isFav(item.id) ? "red" : "black"} />
          </button>
          <img src={item.photo_url} className={styles.cardImg} alt=""/>
          <div style={{padding: '10px'}}>
            <h4>{item.inventory_name}</h4>
          </div>
        </div>
      ))}
    </div>
  );
}
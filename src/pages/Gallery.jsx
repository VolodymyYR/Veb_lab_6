import { useEffect, useState } from 'react';
import { inventoryApi } from '../services/inventoryApi';
import { Heart, X } from 'lucide-react';
import useFavorites from '../hooks/useFavorites';
import styles from './Gallery.module.css';

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [previewItem, setPreviewItem] = useState(null);
  const { toggleFavorite, isFav } = useFavorites();

  useEffect(() => {
    inventoryApi.getAll().then(res => setItems(res.data));
  }, []);

  return (
    <div className={styles.galleryGrid}>
      {items.map(item => (
        <div key={item.id} className={styles.card}>
          <div className={styles.favIcon} onClick={() => toggleFavorite(item)}>
            <Heart size={20} fill={isFav(item.id) ? "red" : "none"} color={isFav(item.id) ? "red" : "black"} />
          </div>
          <div className={styles.imageContainer} onClick={() => setPreviewItem(item)}>
            <img src={item.photo_url} className={styles.cardImg} alt={item.inventory_name} />
          </div>
          <div style={{padding: '15px'}}><h3>{item.inventory_name}</h3></div>
        </div>
      ))}

      {/* Quick View Modal */}
      {previewItem && (
        <div className={styles.modalOverlay} onClick={() => setPreviewItem(null)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <X className="absolute top-4 right-4 cursor-pointer" onClick={() => setPreviewItem(null)} />
            <img src={previewItem.photo_url} className="w-full rounded-lg mb-4" />
            <h2 className="text-2xl font-bold">{previewItem.inventory_name}</h2>
            <p className="mt-2 text-gray-600">{previewItem.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
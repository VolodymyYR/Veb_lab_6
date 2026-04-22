import useFavorites from '../hooks/useFavorites';
import styles from './Gallery.module.css'; 
import { Heart } from 'lucide-react';

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    // Примітка: переконайтеся, що .galleryContainer описаний в CSS, 
    // або змініть на стандартний div
    <div className={styles.galleryContainer || ""}>
      <h1 className="text-center py-6 text-2xl font-bold">Ваші улюблені ❤️</h1>
      {favorites.length === 0 ? (
        <p className="text-center text-gray-500">Список порожній</p>
      ) : (
        <div className={styles.galleryGrid}>
          {favorites.map(item => (
            <div key={item.id} className={styles.card}>
              <div className={styles.favIcon} onClick={() => toggleFavorite(item)}>
                <Heart size={20} fill="red" color="red" />
              </div>
              
              {/* ДОДАНО: Контейнер для зображення */}
              <div className={styles.imageContainer}>
                <img 
                  src={item.photo_url} 
                  className={styles.cardImg} 
                  alt={item.inventory_name} 
                />
              </div>

              <div style={{padding: '15px'}}>
                <h3 className="font-bold text-lg">{item.inventory_name}</h3>
                {/* Можна додати короткий опис, якщо хочете */}
                <p className="text-sm text-gray-500 line-clamp-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
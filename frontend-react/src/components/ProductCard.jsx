import styles from './ProductCard.module.css';

export default function ProductCard({ name, price, description }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{name}</h3>
      <p className={styles.price}>?{price}</p>
      <p className={styles.desc}>{description}</p>
    </div>
  );
}

import { FiLoader } from 'react-icons/fi';
import styles from './Loader.module.css';

/**
 * Spinner shown during API requests.
 */
export const Loader = ({ message = 'Loading...' }) => (
  <div className={styles.loader} role="status" aria-live="polite">
    <FiLoader className={styles.spinner} aria-hidden="true" />
    <p className={styles.message}>{message}</p>
  </div>
);

/**
 * Skeleton placeholders for the user list while data loads.
 */
export const UserListSkeleton = ({ count = 6 }) => (
  <div className={styles.skeletonGrid} aria-hidden="true">
    {Array.from({ length: count }).map((_, index) => (
      <div key={index} className={styles.skeletonCard}>
        <div className={`${styles.skeletonLine} ${styles.skeletonTitle}`} />
        <div className={styles.skeletonLine} />
        <div className={styles.skeletonLine} />
        <div className={`${styles.skeletonLine} ${styles.skeletonShort}`} />
      </div>
    ))}
  </div>
);

export default Loader;

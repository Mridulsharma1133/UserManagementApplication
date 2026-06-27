import { Link } from 'react-router-dom';
import { FiAlertCircle, FiHome } from 'react-icons/fi';
import styles from './NotFound.module.css';

/**
 * Custom 404 page for unknown routes.
 */
const NotFound = () => (
  <div className={styles.page}>
    <div className={styles.content}>
      <FiAlertCircle className={styles.icon} aria-hidden="true" />
      <h1 className={styles.code}>404</h1>
      <h2 className={styles.title}>Page Not Found</h2>
      <p className={styles.message}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className={styles.homeBtn}>
        <FiHome aria-hidden="true" />
        Back to Home
      </Link>
    </div>
  </div>
);

export default NotFound;

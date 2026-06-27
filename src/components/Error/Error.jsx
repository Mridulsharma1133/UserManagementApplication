import { FiAlertCircle, FiRefreshCw } from 'react-icons/fi';
import styles from './Error.module.css';

/**
 * Error display with optional retry action.
 */
const Error = ({ message = 'Something went wrong.', onRetry }) => (
  <div className={styles.error} role="alert">
    <FiAlertCircle className={styles.icon} aria-hidden="true" />
    <h3 className={styles.title}>Oops!</h3>
    <p className={styles.message}>{message}</p>
    {onRetry && (
      <button type="button" className={styles.retryBtn} onClick={onRetry}>
        <FiRefreshCw aria-hidden="true" />
        Try Again
      </button>
    )}
  </div>
);

export default Error;

import { FiAlertTriangle, FiX } from 'react-icons/fi';
import styles from './ConfirmDialog.module.css';

/**
 * Modal confirmation dialog for destructive actions.
 */
const ConfirmDialog = ({ isOpen, title, message, onConfirm, onCancel, isLoading }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <div className={styles.dialog}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onCancel}
          aria-label="Close dialog"
        >
          <FiX />
        </button>

        <div className={styles.iconWrapper}>
          <FiAlertTriangle className={styles.icon} aria-hidden="true" />
        </div>

        <h2 id="dialog-title" className={styles.title}>{title}</h2>
        <p className={styles.message}>{message}</p>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelBtn}
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="button"
            className={styles.confirmBtn}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;

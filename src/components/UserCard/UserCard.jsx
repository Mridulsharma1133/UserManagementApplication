import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiGlobe, FiEye, FiEdit2, FiTrash2 } from 'react-icons/fi';
import styles from './UserCard.module.css';

/**
 * Mobile card view for a single user.
 */
const UserCard = ({ user, onDelete }) => (
  <article className={styles.card}>
    <div className={styles.header}>
      <div className={styles.avatar}>
        {user.name.charAt(0).toUpperCase()}
      </div>
      <div>
        <h3 className={styles.name}>{user.name}</h3>
        <p className={styles.username}>@{user.username}</p>
      </div>
    </div>

    <div className={styles.details}>
      <p className={styles.detail}>
        <FiMail aria-hidden="true" />
        <span>{user.email}</span>
      </p>
      <p className={styles.detail}>
        <FiPhone aria-hidden="true" />
        <span>{user.phone}</span>
      </p>
      <p className={styles.detail}>
        <FiGlobe aria-hidden="true" />
        <span>{user.website}</span>
      </p>
    </div>

    <div className={styles.actions}>
      <Link to={`/users/${user.id}`} className={`${styles.actionBtn} ${styles.viewBtn}`}>
        <FiEye aria-hidden="true" />
        View
      </Link>
      <Link to={`/edit/${user.id}`} className={`${styles.actionBtn} ${styles.editBtn}`}>
        <FiEdit2 aria-hidden="true" />
        Edit
      </Link>
      <button
        type="button"
        className={`${styles.actionBtn} ${styles.deleteBtn}`}
        onClick={() => onDelete(user)}
      >
        <FiTrash2 aria-hidden="true" />
        Delete
      </button>
    </div>
  </article>
);

export default UserCard;

import { Link } from 'react-router-dom';
import { FiEye, FiEdit2, FiTrash2 } from 'react-icons/fi';
import styles from './UserTable.module.css';

/**
 * Desktop table view for the users list.
 */
const UserTable = ({ users, onDelete }) => (
  <div className={styles.tableWrapper}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Website</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td className={styles.nameCell}>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.phone}</td>
            <td>
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.websiteLink}
              >
                {user.website}
              </a>
            </td>
            <td>
              <div className={styles.actions}>
                <Link
                  to={`/users/${user.id}`}
                  className={`${styles.actionBtn} ${styles.viewBtn}`}
                  title="View user"
                  aria-label={`View ${user.name}`}
                >
                  <FiEye />
                </Link>
                <Link
                  to={`/edit/${user.id}`}
                  className={`${styles.actionBtn} ${styles.editBtn}`}
                  title="Edit user"
                  aria-label={`Edit ${user.name}`}
                >
                  <FiEdit2 />
                </Link>
                <button
                  type="button"
                  className={`${styles.actionBtn} ${styles.deleteBtn}`}
                  onClick={() => onDelete(user)}
                  title="Delete user"
                  aria-label={`Delete ${user.name}`}
                >
                  <FiTrash2 />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default UserTable;

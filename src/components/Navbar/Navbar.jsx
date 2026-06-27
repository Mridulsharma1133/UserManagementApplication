import { Link, useLocation } from 'react-router-dom';
import { FiUsers, FiPlus, FiHome } from 'react-icons/fi';
import styles from './Navbar.module.css';

/**
 * Top navigation bar with branding and primary links.
 */
const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.brand}>
          <FiUsers className={styles.brandIcon} aria-hidden="true" />
          <span>User Management</span>
        </Link>

        <div className={styles.links}>
          <Link
            to="/"
            className={`${styles.link} ${isActive('/') ? styles.active : ''}`}
          >
            <FiHome aria-hidden="true" />
            <span>Home</span>
          </Link>
          <Link
            to="/create"
            className={`${styles.link} ${styles.createLink} ${isActive('/create') ? styles.active : ''}`}
          >
            <FiPlus aria-hidden="true" />
            <span>Add User</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

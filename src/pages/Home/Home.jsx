import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiSearch, FiPlus, FiUsers, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import UserTable from '../../components/UserTable/UserTable';
import UserCard from '../../components/UserCard/UserCard';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import Error from '../../components/Error/Error';
import { Loader, UserListSkeleton } from '../../components/Loader/Loader';
import styles from './Home.module.css';

/**
 * Home page — lists all users with search, sort, and CRUD actions.
 */
const Home = ({ usersState }) => {
  const { users, loading, error, fetchUsers, removeUser } = usersState;

  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [userToDelete, setUserToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  /** Client-side filter by name or email */
  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let result = [...users];

    if (query) {
      result = result.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query)
      );
    }

    result.sort((a, b) => {
      const comparison = a.name.localeCompare(b.name);
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [users, searchQuery, sortOrder]);

  const handleDeleteClick = useCallback((user) => {
    setUserToDelete(user);
  }, []);

  const handleDeleteConfirm = async () => {
    if (!userToDelete) return;

    setIsDeleting(true);
    try {
      await removeUser(userToDelete.id);
      toast.success(`${userToDelete.name} has been deleted successfully.`);
      setUserToDelete(null);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to delete user.');
    } finally {
      setIsDeleting(false);
    }
  };

  const toggleSort = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  };

  return (
    <div className={styles.home}>
      {/* Page header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Users Dashboard</h1>
          <p className={styles.subtitle}>
            Manage your users — view, create, edit, and delete records.
          </p>
        </div>
        <Link to="/create" className={styles.addBtn}>
          <FiPlus aria-hidden="true" />
          Add User
        </Link>
      </div>

      {/* Stats card */}
      <div className={styles.statsCard}>
        <FiUsers className={styles.statsIcon} aria-hidden="true" />
        <div>
          <p className={styles.statsLabel}>Total Users</p>
          <p className={styles.statsValue}>{users.length}</p>
        </div>
      </div>

      {/* Toolbar: search + sort */}
      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <FiSearch className={styles.searchIcon} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
            aria-label="Search users"
          />
        </div>
        <button type="button" className={styles.sortBtn} onClick={toggleSort}>
          {sortOrder === 'asc' ? <FiArrowUp aria-hidden="true" /> : <FiArrowDown aria-hidden="true" />}
          Sort by Name ({sortOrder === 'asc' ? 'A–Z' : 'Z–A'})
        </button>
      </div>

      {/* Content states */}
      {loading && users.length === 0 ? (
        <>
          <Loader message="Fetching users..." />
          <UserListSkeleton />
        </>
      ) : error && users.length === 0 ? (
        <Error message={error} onRetry={fetchUsers} />
      ) : filteredUsers.length === 0 ? (
        <div className={styles.empty}>
          <FiUsers className={styles.emptyIcon} aria-hidden="true" />
          <h3>No users found</h3>
          <p>
            {searchQuery
              ? 'Try adjusting your search query.'
              : 'Get started by adding your first user.'}
          </p>
          {!searchQuery && (
            <Link to="/create" className={styles.addBtn}>
              <FiPlus aria-hidden="true" />
              Add User
            </Link>
          )}
        </div>
      ) : (
        <>
          <UserTable users={filteredUsers} onDelete={handleDeleteClick} />
          <div className={styles.cardGrid}>
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} onDelete={handleDeleteClick} />
            ))}
          </div>
        </>
      )}

      {/* Delete confirmation modal */}
      <ConfirmDialog
        isOpen={!!userToDelete}
        title="Delete User"
        message={
          userToDelete
            ? `Are you sure you want to delete "${userToDelete.name}"? This action cannot be undone.`
            : ''
        }
        onConfirm={handleDeleteConfirm}
        onCancel={() => setUserToDelete(null)}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default Home;

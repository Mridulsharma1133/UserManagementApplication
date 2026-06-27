import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiEdit } from 'react-icons/fi';
import UserForm from '../../components/UserForm/UserForm';
import Loader from '../../components/Loader/Loader';
import Error from '../../components/Error/Error';
import * as userService from '../../services/userService';
import styles from './EditUser.module.css';

/**
 * Edit User page — fetches existing user, pre-fills form, submits PUT request.
 */
const EditUser = ({ usersState }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { editUser, users } = usersState;

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const cached = users.find((u) => u.id === Number(id));
        const data = cached || (await userService.getUserById(id));
        if (isMounted) setUser(data);
      } catch (err) {
        const message = err.response?.data?.message || err.message || 'Failed to fetch user.';
        if (isMounted) {
          setError(message);
          toast.error(message);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadUser();

    return () => {
      isMounted = false;
    };
  }, [id, users]);

  const handleRetry = async () => {
    setLoading(true);
    setError(null);
    try {
      const cached = users.find((u) => u.id === Number(id));
      const data = cached || (await userService.getUserById(id));
      setUser(data);
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Failed to fetch user.';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await editUser(id, data);
      toast.success('User updated successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to update user.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <Loader message="Loading user details..." />;
  if (error) return <Error message={error} onRetry={handleRetry} />;
  if (!user) return <Error message="User not found." />;

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <FiEdit className={styles.icon} aria-hidden="true" />
          <div>
            <h1 className={styles.title}>Edit User</h1>
            <p className={styles.subtitle}>Update the details for {user.name}.</p>
          </div>
        </div>
        <UserForm
          defaultValues={{
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone,
            website: user.website,
          }}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Update User"
        />
      </div>
    </div>
  );
};

export default EditUser;

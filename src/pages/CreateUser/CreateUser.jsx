import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiUserPlus } from 'react-icons/fi';
import UserForm from '../../components/UserForm/UserForm';
import styles from './CreateUser.module.css';

/**
 * Create User page — form submission triggers POST request.
 */
const CreateUser = ({ usersState }) => {
  const { addUser } = usersState;
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await addUser(data);
      toast.success('User created successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to create user.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <FiUserPlus className={styles.icon} aria-hidden="true" />
          <div>
            <h1 className={styles.title}>Create New User</h1>
            <p className={styles.subtitle}>Fill in the details below to add a new user.</p>
          </div>
        </div>
        <UserForm onSubmit={handleSubmit} isSubmitting={isSubmitting} submitLabel="Create User" />
      </div>
    </div>
  );
};

export default CreateUser;

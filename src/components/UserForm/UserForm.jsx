import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { FiSave, FiX } from 'react-icons/fi';
import styles from './UserForm.module.css';

/**
 * Reusable form for creating and editing users.
 */
const UserForm = ({ defaultValues = {}, onSubmit, isSubmitting, submitLabel = 'Save User' }) => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues });

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.field}>
        <label htmlFor="name">Name *</label>
        <input
          id="name"
          type="text"
          placeholder="Enter full name"
          className={errors.name ? styles.inputError : ''}
          {...register('name', { required: 'Name is required' })}
        />
        {errors.name && <span className={styles.error}>{errors.name.message}</span>}
      </div>

      <div className={styles.field}>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          placeholder="Enter username"
          {...register('username')}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="email">Email *</label>
        <input
          id="email"
          type="email"
          placeholder="Enter email address"
          className={errors.email ? styles.inputError : ''}
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Please enter a valid email address',
            },
          })}
        />
        {errors.email && <span className={styles.error}>{errors.email.message}</span>}
      </div>

      <div className={styles.field}>
        <label htmlFor="phone">Phone *</label>
        <input
          id="phone"
          type="tel"
          placeholder="Enter phone number"
          className={errors.phone ? styles.inputError : ''}
          {...register('phone', { required: 'Phone is required' })}
        />
        {errors.phone && <span className={styles.error}>{errors.phone.message}</span>}
      </div>

      <div className={styles.field}>
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          placeholder="e.g. example.com"
          {...register('website')}
        />
      </div>

      <div className={styles.actions}>
        <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
          <FiSave aria-hidden="true" />
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
        <button
          type="button"
          className={styles.cancelBtn}
          onClick={() => navigate(-1)}
        >
          <FiX aria-hidden="true" />
          Cancel
        </button>
      </div>
    </form>
  );
};

export default UserForm;

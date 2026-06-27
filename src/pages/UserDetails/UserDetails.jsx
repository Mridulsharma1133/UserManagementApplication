import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FiArrowLeft,
  FiUser,
  FiMail,
  FiPhone,
  FiGlobe,
  FiBriefcase,
  FiMapPin,
} from 'react-icons/fi';
import Loader from '../../components/Loader/Loader';
import Error from '../../components/Error/Error';
import * as userService from '../../services/userService';
import styles from './UserDetails.module.css';

/**
 * User Details page — displays full profile for a single user.
 */
const UserDetails = ({ usersState }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users } = usersState;

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const cached = users.find((u) => u.id === Number(id));
        if (cached && cached.address && cached.company) {
          if (isMounted) setUser(cached);
        } else {
          const data = await userService.getUserById(id);
          if (isMounted) setUser(data);
        }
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
      if (cached && cached.address && cached.company) {
        setUser(cached);
      } else {
        const data = await userService.getUserById(id);
        setUser(data);
      }
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Failed to fetch user.';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader message="Loading user profile..." />;
  if (error) return <Error message={error} onRetry={handleRetry} />;
  if (!user) return <Error message="User not found." />;

  const { address, company } = user;

  return (
    <div className={styles.page}>
      <button type="button" className={styles.backBtn} onClick={() => navigate(-1)}>
        <FiArrowLeft aria-hidden="true" />
        Back
      </button>

      <div className={styles.card}>
        {/* Profile header */}
        <div className={styles.profileHeader}>
          <div className={styles.avatar}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className={styles.name}>{user.name}</h1>
            <p className={styles.username}>@{user.username}</p>
          </div>
        </div>

        {/* Contact info */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Contact Information</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <FiUser className={styles.infoIcon} aria-hidden="true" />
              <div>
                <p className={styles.infoLabel}>Name</p>
                <p className={styles.infoValue}>{user.name}</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <FiMail className={styles.infoIcon} aria-hidden="true" />
              <div>
                <p className={styles.infoLabel}>Email</p>
                <p className={styles.infoValue}>{user.email}</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <FiPhone className={styles.infoIcon} aria-hidden="true" />
              <div>
                <p className={styles.infoLabel}>Phone</p>
                <p className={styles.infoValue}>{user.phone}</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <FiGlobe className={styles.infoIcon} aria-hidden="true" />
              <div>
                <p className={styles.infoLabel}>Website</p>
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  {user.website}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Company info */}
        {company && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Company</h2>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <FiBriefcase className={styles.infoIcon} aria-hidden="true" />
                <div>
                  <p className={styles.infoLabel}>Company Name</p>
                  <p className={styles.infoValue}>{company.name}</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <FiBriefcase className={styles.infoIcon} aria-hidden="true" />
                <div>
                  <p className={styles.infoLabel}>Catch Phrase</p>
                  <p className={styles.infoValue}>{company.catchPhrase}</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <FiBriefcase className={styles.infoIcon} aria-hidden="true" />
                <div>
                  <p className={styles.infoLabel}>Business</p>
                  <p className={styles.infoValue}>{company.bs}</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Address info */}
        {address && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Address</h2>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <FiMapPin className={styles.infoIcon} aria-hidden="true" />
                <div>
                  <p className={styles.infoLabel}>Street</p>
                  <p className={styles.infoValue}>{address.street}</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <FiMapPin className={styles.infoIcon} aria-hidden="true" />
                <div>
                  <p className={styles.infoLabel}>Suite</p>
                  <p className={styles.infoValue}>{address.suite}</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <FiMapPin className={styles.infoIcon} aria-hidden="true" />
                <div>
                  <p className={styles.infoLabel}>City</p>
                  <p className={styles.infoValue}>{address.city}</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <FiMapPin className={styles.infoIcon} aria-hidden="true" />
                <div>
                  <p className={styles.infoLabel}>Zipcode</p>
                  <p className={styles.infoValue}>{address.zipcode}</p>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default UserDetails;

import { useState, useEffect, useCallback } from 'react';
import * as userService from '../services/userService';

/**
 * Custom hook for managing users list and CRUD operations.
 * JSONPlaceholder does not persist writes, so local state is updated optimistically.
 */
export const useUsers = (autoFetch = true) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /** Fetch all users from the API */
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await userService.getUsers();
      setUsers(data);
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Failed to fetch users';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (autoFetch) {
      fetchUsers();
    }
  }, [autoFetch, fetchUsers]);

  /** Add a new user — merges API response with submitted data */
  const addUser = useCallback(async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const created = await userService.createUser(userData);
      const newUser = { ...userData, ...created };
      setUsers((prev) => [...prev, newUser]);
      return newUser;
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Failed to create user';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /** Update an existing user in local state */
  const editUser = useCallback(async (id, userData) => {
    setLoading(true);
    setError(null);
    try {
      const updated = await userService.updateUser(id, userData);
      const merged = { ...userData, ...updated, id: Number(id) };
      setUsers((prev) =>
        prev.map((user) => (user.id === Number(id) ? { ...user, ...merged } : user))
      );
      return merged;
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Failed to update user';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /** Remove a user from local state after API call */
  const removeUser = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await userService.deleteUser(id);
      setUsers((prev) => prev.filter((user) => user.id !== Number(id)));
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Failed to delete user';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    users,
    loading,
    error,
    fetchUsers,
    addUser,
    editUser,
    removeUser,
    setUsers,
  };
};

import api from '../api/axios';

/**
 * User API service — all network calls for user CRUD operations.
 */

/** Fetch all users */
export const getUsers = async () => {
  const response = await api.get('/users');
  return response.data;
};

/** Fetch a single user by ID */
export const getUserById = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

/** Create a new user */
export const createUser = async (userData) => {
  const response = await api.post('/users', userData);
  return response.data;
};

/** Update an existing user */
export const updateUser = async (id, userData) => {
  const response = await api.put(`/users/${id}`, userData);
  return response.data;
};

/** Delete a user */
export const deleteUser = async (id) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};

import axios from 'axios';

/**
 * Shared Axios instance for JSONPlaceholder API.
 * All HTTP configuration lives here — components never import axios directly.
 */
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export default api;

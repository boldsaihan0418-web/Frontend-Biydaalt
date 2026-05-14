import { apiClient } from './apiClient';
export const fetchPosts = () => apiClient('/posts?_limit=10'); 
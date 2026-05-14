import { apiClient} from './apiClient';
export const fetchTodos = () => apiClient('/todos?_limit=10');
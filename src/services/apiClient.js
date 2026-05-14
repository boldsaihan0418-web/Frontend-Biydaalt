const BASE_URL = 'https://jsonplaceholder.typicode.com'; 

export const apiClient = async (endpoint, options = {}) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, options);
  if (!response.ok) throw new Error('Network response was not ok');
  return response.json();
};
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/products';

// Get all products
export const getAllProducts = () => axios.get(API_BASE_URL);

// Get one product by id
export const getProductById = (id) => axios.get(`${API_BASE_URL}/${id}`);

// Create a new product
export const createProduct = (product) => axios.post(API_BASE_URL, product);

// Update an existing product
export const updateProduct = (id, product) => axios.put(`${API_BASE_URL}/${id}`, product);

// Delete a product
export const deleteProduct = (id) => axios.delete(`${API_BASE_URL}/${id}`);

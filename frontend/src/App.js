import React, { useState, useEffect } from 'react';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from './services/productService';

function App() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loadError, setLoadError] = useState('');

  const fetchProducts = async () => {
    try {
      const response = await getAllProducts();
      setProducts(response.data);
      setLoadError('');
    } catch (err) {
      setLoadError('Could not connect to backend. Is the Spring Boot server running on port 8080?');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddOrUpdate = async (product) => {
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, product);
        setEditingProduct(null);
      } else {
        await createProduct(product);
      }
      fetchProducts();
    } catch (err) {
      alert('Error saving product. Check the backend console for details.');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteProduct(id);
      fetchProducts();
    } catch (err) {
      alert('Error deleting product.');
    }
  };

  return (
    <div className="container">
      <h1>📦 Product Manager</h1>
      {loadError && <div className="error card">{loadError}</div>}
      <ProductForm
        onSubmit={handleAddOrUpdate}
        editingProduct={editingProduct}
        onCancelEdit={() => setEditingProduct(null)}
      />
      <ProductList products={products} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default App;

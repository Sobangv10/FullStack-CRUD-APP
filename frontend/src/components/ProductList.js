import React from 'react';

function ProductList({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return <p style={{ textAlign: 'center' }}>No products yet. Add one above!</p>;
  }

  return (
    <div className="card">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.description}</td>
              <td>₹{product.price}</td>
              <td>{product.quantity}</td>
              <td>
                <button className="action-btn edit-btn" onClick={() => onEdit(product)}>
                  Edit
                </button>
                <button className="action-btn delete-btn" onClick={() => onDelete(product.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;

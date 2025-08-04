import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3001/data')
      .then(response => {
        console.log('Response data:', response.data); // Debugging log
        let data;
        if (typeof response.data === 'string') {
          data = response.data.trim().split('\n').map(line => JSON.parse(line));
        } else {
          data = response.data;
        }
        setCartItems(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="flex justify-center items-center h-screen">
      <div>
        {Array.isArray(cartItems) && cartItems.map((item, index) => (
          <div key={index} className="border p-4 m-2">
            <h2>{item.menuName}</h2>
            <img src={item.image} alt={item.menuName} className="w-32 h-32" />
            <p>Price: RM {item.price}</p>
            <p>Count: {item.count}</p>
            <p>Add-Ons: {item.addOns.join(', ')}</p>
            <p>Combos: {item.combos.join(', ')}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cart;
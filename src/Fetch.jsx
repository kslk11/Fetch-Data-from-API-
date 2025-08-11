import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Fatch = () => {
  const [data, setData] = useState([]);
  const [toggle, setToggle] = useState(false);
  const [searchItem, setSearchItem] = useState('');
  const [sortOrder, setSortOrder] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await fetch('https://fakestoreapi.com/products');
      const result = await res.json();
      setData(result);
      setLoading(false);
    } catch (error) {
      console.error('Fetch Error:', error);
      setLoading(false);
    }
  };

  const abc = () => {
    setToggle(!toggle);
    navigate(toggle ? '/' : '/about-react');
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const searchingAndSorting = data
    .filter(
      (item) =>
        (item.title.toLowerCase().includes(searchItem.toLowerCase()) ||
          item.category.toLowerCase().includes(searchItem.toLowerCase())) &&
        (categoryFilter === 'all' ||
          item.category.toLowerCase() === categoryFilter.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === 'lowToHigh') {
        return a.price - b.price;
      } else if (sortOrder === 'highToLow') {
        return b.price - a.price;
      } else {
        return 0;
      }
    });

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      {loading ? (
        <div>
          <p>loading....</p>
        </div>
      ) : (
        <>
          <div className="flex justify-end p-4">
            <span className="bg-green-500 text-white px-4 py-2 rounded">
              Cart: {cartCount}
            </span>
          </div>

          <div className="flex justify-center my-4">
            <input
              className="border w-72 rounded-xl p-2"
              placeholder="Search..."
              value={searchItem}
              onChange={(e) => setSearchItem(e.target.value)}
            />
          </div>

          <div className="flex justify-center gap-4 mb-4">
            <button
              className="bg-blue-500 text-white px-4 py-1 rounded"
              onClick={() => setCategoryFilter('all')}
            >
              All
            </button>
            <button
              className="bg-blue-500 text-white px-4 py-1 rounded"
              onClick={() => setCategoryFilter("men's clothing")}
            >
              Men's Clothing
            </button>
            <button
              className="bg-blue-500 text-white px-4 py-1 rounded"
              onClick={() => setCategoryFilter("women's clothing")}
            >
              Women's Clothing
            </button>
            <button
              className="bg-blue-500 text-white px-4 py-1 rounded"
              onClick={() => setCategoryFilter('jewelery')}
            >
              Jewelery
            </button>
            <button
              className="bg-blue-500 text-white px-4 py-1 rounded"
              onClick={() => setCategoryFilter('electronics')}
            >
              Electronics
            </button>
            <select
              className="border rounded px-2"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="">Sort by Price</option>
              <option value="lowToHigh">Low to High</option>
              <option value="highToLow">High to Low</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
            {searchingAndSorting.map((item) => {
              const inCart = cartItems.find((cart) => cart.id === item.id);
              return (
                <div
                  key={item.id}
                  className="max-w-sm w-full bg-white border border-gray-200 rounded-lg shadow p-4"
                >
                  <div className="flex justify-center">
                    <img
                      className="h-48 object-contain"
                      src={item.image}
                      alt={item.title}
                    />
                  </div>

                  <div className="mt-4">
                    <div className="font-semibold text-blue-600 text-lg h-20 line-clamp-2">
                      {item.title}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      {item.category}
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-sm">
                      <span className="text-yellow-600 font-semibold">
                        ⭐ {item.rating.rate}
                      </span>
                      <span className="text-gray-500">
                        ({item.rating.count} ratings)
                      </span>
                    </div>
                    <div className="mt-2 font-bold text-green-700">
                      ${item.price}
                    </div>

                    {inCart ? (
                      <div className="flex items-center gap-2 mt-4">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className=" text-black font-bold px-3 py-1"
                        >
                          -
                        </button>
                        <span className='border px-2'>{inCart.quantity}</span>
                        <button
                          onClick={() => addToCart(item)}
                          className=" text-black font-bold px-3 py-1"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
                        onClick={() => addToCart(item)}
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center mt-10">
            <button
              className="p-2 text-white bg-orange-400 rounded-lg"
              onClick={abc}
            >
              Change
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default Fatch;

import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { IoCloseOutline } from "react-icons/io5";


const CartSidebar = ({ open, onClose }) => {
  const { state, dispatch } = useCart();
  const items = state.items;
  const grandTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    dispatch({ type: 'CLEAR_CART' });
    setTimeout(() => {
      setOrderPlaced(false);
      setCheckout(false);
      setForm({ name: '', email: '', address: '' });
      onClose();
    }, 2500);
  };

  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white dark:bg-gray-900 shadow-lg z-[9999] transform transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
        <h2 className="text-lg font-bold">{checkout ? 'Checkout' : 'Your Cart'}</h2>
        <button onClick={onClose} aria-label="Close cart">
          <IoCloseOutline className="text-2xl" />
        </button>
      </div>
      <div className="p-4 flex-1 flex flex-col gap-4 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 120px)' }}>
        {orderPlaced ? (
          <div className="text-center text-green-600 font-bold mt-10">Thank you! Your order has been placed.</div>
        ) : checkout ? (
          <form onSubmit={handleOrder} className="flex flex-col gap-3">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleInput}
              placeholder="Name"
              className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1"
              required
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleInput}
              placeholder="Email"
              className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1"
              required
            />
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleInput}
              placeholder="Address"
              className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1"
              required
            />
            <button
              type="submit"
              className="w-full bg-primary text-white py-2 rounded hover:bg-primary/90 mt-2"
            >
              Place Order
            </button>
            <button
              type="button"
              className="w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white py-2 rounded mt-2"
              onClick={() => setCheckout(false)}
            >
              Back to Cart
            </button>
          </form>
        ) : items.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">Your cart is empty.</div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex gap-3 items-center border-b pb-2 dark:border-gray-700">
              <img src={item.img} alt={item.title} className="w-14 h-14 object-cover rounded" />
              <div className="flex-1">
                <div className="font-semibold">{item.title}</div>
                <div className="text-xs text-gray-500">${item.price.toFixed(2)}</div>
                <div className="flex items-center gap-2 mt-1">
                  <button
                    className="px-2 py-0.5 bg-gray-200 dark:bg-gray-700 rounded"
                    onClick={() => dispatch({ type: 'DECREMENT', payload: item.id })}
                  >-</button>
                  <span>{item.quantity}</span>
                  <button
                    className="px-2 py-0.5 bg-gray-200 dark:bg-gray-700 rounded"
                    onClick={() => dispatch({ type: 'INCREMENT', payload: item.id })}
                  >+</button>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <button
                  className="text-xs text-red-500 hover:underline"
                  onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
                >Remove</button>
                <div className="font-bold mt-2">${(item.price * item.quantity).toFixed(2)}</div>
              </div>
            </div>
          ))
        )}
      </div>
      {!orderPlaced && !checkout && (
        <div className="p-4 border-t dark:border-gray-700">
          <div className="flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
          <button
            className="w-full mt-4 bg-primary text-white py-2 rounded hover:bg-primary/90 disabled:opacity-50"
            disabled={items.length === 0}
            onClick={() => setCheckout(true)}
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default CartSidebar;

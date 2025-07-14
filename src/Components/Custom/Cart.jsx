import React from 'react';
import { Link } from 'react-router';
import { Plus, Minus, Trash2, ShoppingCart, CreditCard } from 'lucide-react';
import useCart from '../../Hooks/useCart';

const Cart = () => {
  const {
    cart,
    isCartLoading,
    updateQuantity,
    removeFromCart,
    initiateCheckout,
    isInitiatingCheckout,
  } = useCart();

  const handleQuantityChange = (medicineId, currentQuantity, change) => {
    const newQuantity = currentQuantity + change;
    updateQuantity({ medicineId, quantity: newQuantity });
  };

  const handleRemoveItem = (medicineId) => {
    removeFromCart(medicineId);
  };

  const calculateSubtotal = () => {
    return cart.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  };

  if (isCartLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container mx-auto flex flex-col items-center justify-center gap-6 py-20 text-center">
        <ShoppingCart size={64} className="text-gray-300" />
        <h2 className="text-3xl font-bold text-gray-700">Your Cart is Empty</h2>
        <p className="text-gray-500">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link
          to="/shop"
          className="btn bg-lime-300 text-gray-900 hover:bg-lime-400"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  const subtotal = calculateSubtotal();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-4xl font-bold text-gray-800">
        Your Shopping Cart
      </h1>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="overflow-x-auto rounded-lg border bg-white shadow-md lg:col-span-2">
          <table className="table w-full">
            <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
              <tr>
                <th>Product</th>
                <th className="text-center">Quantity</th>
                <th className="text-right">Price</th>
                <th className="text-right">Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.items.map((item) => (
                <tr key={item.medicineId} className="hover:bg-gray-50">
                  <td>
                    <div className="font-bold">{item.name}</div>
                    <div className="text-sm opacity-60">{item.company}</div>
                  </td>
                  <td className="text-center">
                    <div className="join">
                      <button
                        onClick={() =>
                          handleQuantityChange(
                            item.medicineId,
                            item.quantity,
                            -1,
                          )
                        }
                        className="btn join-item btn-sm"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="join-item flex w-12 items-center justify-center bg-base-200 px-3 font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          handleQuantityChange(
                            item.medicineId,
                            item.quantity,
                            1,
                          )
                        }
                        className="btn join-item btn-sm"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </td>
                  <td className="text-right font-mono">
                    ৳{item.price.toFixed(2)}
                  </td>
                  <td className="text-right font-mono font-semibold">
                    ৳{(item.price * item.quantity).toFixed(2)}
                  </td>
                  <td className="text-center">
                    <button
                      onClick={() => handleRemoveItem(item.medicineId)}
                      className="btn text-red-500 btn-ghost btn-sm"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Order Summary */}
        <div className="rounded-lg border bg-white p-6 shadow-md lg:col-span-1">
          <h2 className="mb-4 text-2xl font-bold">Order Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-mono">৳{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-mono">Free</span>
            </div>
            <div className="divider"></div>
            <div className="flex justify-between text-xl font-bold">
              <span>Grand Total</span>
              <span className="font-mono">৳{subtotal.toFixed(2)}</span>
            </div>
          </div>
          <div className="mt-6">
            {/* The Link is now a Button that triggers the mutation */}
            <button
              onClick={() => initiateCheckout(cart)}
              disabled={isInitiatingCheckout}
              className="btn btn-block bg-lime-300 text-gray-900 hover:bg-lime-400 disabled:bg-gray-300"
            >
              {isInitiatingCheckout ? (
                <span className="loading loading-spinner"></span>
              ) : (
                <CreditCard size={18} />
              )}
              {isInitiatingCheckout ? 'Processing...' : 'Proceed to Checkout'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

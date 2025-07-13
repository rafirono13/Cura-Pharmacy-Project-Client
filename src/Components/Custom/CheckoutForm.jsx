import React, { useState, useEffect } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import useAuth from '../../Auth/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const CheckoutForm = ({ cart }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const [clientSecret, setClientSecret] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  // ✅ Ensure totalPrice is always a number, defaulting to 0
  const totalPrice =
    cart?.items?.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    ) || 0;

  useEffect(() => {
    // ✅ DEBUG: Log the calculated total price in the browser console
    console.log('Calculated Total Price:', totalPrice);

    // Only make the API call if the price is valid
    if (totalPrice > 0) {
      axiosSecure
        .post('/payments/create-payment-intent', { price: totalPrice })
        .then((res) => {
          setClientSecret(res.data.clientSecret);
        })
        .catch((err) => {
          // Display a user-friendly error if the API call fails
          setError(
            'Could not initialize payment. Please check your cart and try again.',
          );
          console.error('Error fetching client secret:', err);
        });
    }
  }, [totalPrice, axiosSecure]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements || !clientSecret) {
      return;
    }

    const card = elements.getElement(CardElement);
    if (card == null) {
      return;
    }

    setProcessing(true);

    const { paymentIntent, error: confirmError } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: card,
          billing_details: {
            email: user?.email || 'anonymous',
            name: user?.displayName || 'anonymous',
          },
        },
      });

    if (confirmError) {
      setError(confirmError.message);
      setProcessing(false);
      return;
    }

    if (paymentIntent.status === 'succeeded') {
      console.log('✅ Payment Confirmed by Stripe!'); // Confirmation Log

      // ✅ Create the final payment object, now including sellerEmail
      const payment = {
        transactionId: paymentIntent.id,
        userEmail: user.email,
        amount: totalPrice,
        status: 'paid',
        items: cart.items.map((item) => ({
          medicineId: item.medicineId,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          sellerEmail: item.sellerEmail, // <-- Add this crucial field
        })),
      };

      console.log('📦 Preparing to save payment to DB:', payment); // Data Log

      try {
        const { data } = await axiosSecure.post('/payments', payment);
        if (data.insertedId) {
          console.log('💾 Payment successfully saved to database!'); // Success Log
          Swal.fire({
            title: 'Payment Successful!',
            text: `Your transaction ID is ${paymentIntent.id}`,
            icon: 'success',
          });
          navigate(`/invoice/${paymentIntent.id}`);
        }
      } catch (dbError) {
        setError('Failed to save payment information.');
        console.error('Database save error:', dbError);
      }
    }
    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-lg border bg-gray-50 p-4">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                  color: '#aab7c4',
                },
              },
              invalid: {
                color: '#9e2146',
              },
            },
          }}
        />
      </div>
      <button
        type="submit"
        disabled={!stripe || !clientSecret || processing}
        className="btn btn-block bg-lime-300 text-gray-900 hover:bg-lime-400 disabled:bg-gray-300"
      >
        {processing ? (
          <span className="loading loading-spinner"></span>
        ) : (
          `Pay ৳${totalPrice.toFixed(2)}`
        )}
      </button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </form>
  );
};

export default CheckoutForm;

import React, { useState, useEffect } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useAuth from '../../Auth/useAuth';

const CheckoutForm = ({ pendingPayment }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [clientSecret, setClientSecret] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const totalPrice = pendingPayment?.amount || 0;

  useEffect(() => {
    if (totalPrice > 0) {
      axiosSecure
        .post('/payments/create-payment-intent', { price: totalPrice })
        .then((res) => setClientSecret(res.data.clientSecret));
    }
  }, [totalPrice, axiosSecure]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements || !clientSecret) return;

    const card = elements.getElement(CardElement);
    if (card == null) return;

    setProcessing(true);

    const { paymentIntent, error: confirmError } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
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
      try {
        // UPDATE the existing payment record instead of creating a new one
        await axiosSecure.patch(`/payments/${pendingPayment._id}/complete`, {
          transactionId: paymentIntent.id,
        });

        // Invalidate queries to make sure history is refetched
        queryClient.invalidateQueries({
          queryKey: ['paymentHistory', user?.email],
        });

        Swal.fire(
          'Payment Successful!',
          `Your transaction ID is ${paymentIntent.id}`,
          'success',
        );
        // Navigate to invoice using the payment's _id for consistency
        navigate(`/invoice/${pendingPayment._id}`);
      } catch (dbError) {
        console.error('Error updating payment information:', dbError);
        setError('Failed to update payment information.');
      }
    }
    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-lg border bg-gray-50 p-4">
        <CardElement
          options={{ style: { base: { fontSize: '16px', color: '#424770' } } }}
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

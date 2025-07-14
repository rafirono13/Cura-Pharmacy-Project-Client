import React from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';
import CheckoutForm from './CheckoutForm';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const Checkout = () => {
  const { paymentId } = useParams();
  const axiosSecure = useAxiosSecure();

  // Fetch the specific pending payment using its ID from the URL
  const { data: pendingPayment, isLoading } = useQuery({
    queryKey: ['pendingPayment', paymentId],
    queryFn: async () => {
      const { data } = await axiosSecure.get(`/payments/${paymentId}`);
      return data;
    },
    enabled: !!paymentId,
    refetchOnWindowFocus: true,
    staleTime: 0,
    onError: (error) => {
      console.error('Error fetching pending payment:', error);
    },
  });

  if (isLoading || !pendingPayment) {
    return (
      <div className="flex h-96 items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  // Prevent user from paying for an already paid order
  if (pendingPayment.status === 'paid') {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold text-red-500">Order Already Paid</h2>
        <p>This order has already been completed.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-8 text-center text-4xl font-bold text-gray-800">
        Complete Your Purchase
      </h1>
      <div className="rounded-lg border bg-white p-8 shadow-lg">
        <Elements stripe={stripePromise}>
          <CheckoutForm pendingPayment={pendingPayment} />
        </Elements>
      </div>
    </div>
  );
};

export default Checkout;

import { createBrowserRouter } from 'react-router';
import HomeLayout from './../Layouts/HomeLayout';
import Homepage from '../Components/Home/Homepage';
import AuthLayout from '../Layouts/AuthLayout';
import Login from '../Components/Common/Auth Pages/Login';
import Register from '../Components/Common/Auth Pages/register';
import DashBoardLayouts from '../Layouts/DashBoardLayouts';
import UserProfile from '../Components/Private/Dashboard/UserProfile';
import AddMedicine from '../Components/Private/Dashboard/AddMedicine';
import ManageMedicines from './../Components/Private/Dashboard/ManageMedicines';
import UpdateMedicine from '../Components/Private/Dashboard/UpdateMedicine';
import AskForAd from '../Components/Private/Dashboard/askForAd';
import ManageBanners from '../Components/Private/Dashboard/Admin/ManageBanners';
import ManageCategory from '../Components/Private/Dashboard/Admin/ManageCategory';
import Shop from '../Components/Custom/Shop';
import Cart from '../Components/Custom/Cart';
import Checkout from '../Components/Custom/Checkout';
import Invoice from '../Components/Custom/Invoice';
import ManageAllMedicines from '../Components/Private/Dashboard/Admin/ManageAllMedicines';
import ManageUsers from '../Components/Private/Dashboard/Admin/ManageUsers';
import UserPaymentHistory from '../Components/Private/Dashboard/UserPaymentHistory';
import SellerPaymentHistory from '../Components/Private/Dashboard/SellerPaymentHistory';
import PaymentManagement from '../Components/Private/Dashboard/Admin/PaymentManagement';
import SalesReport from '../Components/Private/Dashboard/Admin/SalesReport';
import DashboardHome from '../Components/Private/Dashboard/DashboardHome';

import PrivateRoute from './../Auth/PrivateRoute';
import AdminRoute from './../Auth/AdminRoute';
import SellerRoute from './../Auth/SellerRoute';
import ErrorPage from '../Components/Error/ErrorPage';
import ForbiddenPage from '../Components/Error/ForbiddenPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomeLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Homepage />,
      },
      {
        path: 'shop',
        element: <Shop />,
      },
      {
        // Cart, Checkout, and Invoice should only be accessible by logged-in users
        path: 'cart',
        element: (
          <PrivateRoute>
            <Cart />
          </PrivateRoute>
        ),
      },
      {
        path: 'checkout/:paymentId',
        element: (
          <PrivateRoute>
            <Checkout />
          </PrivateRoute>
        ),
      },
      {
        path: 'invoice/:paymentId',
        element: (
          <PrivateRoute>
            <Invoice />
          </PrivateRoute>
        ),
      },
      {
        path: 'unauthorized',
        element: <ForbiddenPage />,
      },
    ],
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'register',
        element: <Register />,
      },
    ],
  },
  {
    path: '/dashboard',
    element: (
      <PrivateRoute>
        <DashBoardLayouts />
      </PrivateRoute>
    ),
    errorElement: <ErrorPage />,
    children: [
      // --- General Authenticated Routes ---
      {
        index: true,
        element: <DashboardHome />,
      },
      {
        path: 'user-profile',
        element: <UserProfile />,
      },
      // --- User-Specific Routes ---
      {
        path: 'user/payment-history',
        element: <UserPaymentHistory />,
      },

      // --- Admin-Specific Routes ---
      {
        path: 'admin/manage-users',
        element: (
          <AdminRoute>
            <ManageUsers />
          </AdminRoute>
        ),
      },
      {
        path: 'admin/manage-banners',
        element: (
          <AdminRoute>
            <ManageBanners />
          </AdminRoute>
        ),
      },
      {
        path: 'admin/manage-category',
        element: (
          <AdminRoute>
            <ManageCategory />
          </AdminRoute>
        ),
      },
      {
        path: 'admin/manage-all-medicines',
        element: (
          <AdminRoute>
            <ManageAllMedicines />
          </AdminRoute>
        ),
      },
      {
        path: 'admin/payment-management',
        element: (
          <AdminRoute>
            <PaymentManagement />
          </AdminRoute>
        ),
      },
      {
        path: 'admin/sales-report',
        element: (
          <AdminRoute>
            <SalesReport />
          </AdminRoute>
        ),
      },

      // --- Seller-Specific Routes ---
      {
        path: 'seller/add-medicine',
        element: (
          <SellerRoute>
            <AddMedicine />
          </SellerRoute>
        ),
      },
      {
        path: 'seller/manage-medicines',
        element: (
          <SellerRoute>
            <ManageMedicines />
          </SellerRoute>
        ),
      },
      {
        path: 'seller/update-medicine/:id',
        element: (
          <SellerRoute>
            <UpdateMedicine />
          </SellerRoute>
        ),
      },
      {
        path: 'seller/ask-for-advertisement',
        element: (
          <SellerRoute>
            <AskForAd />
          </SellerRoute>
        ),
      },
      {
        path: 'seller/payment-history',
        element: (
          <SellerRoute>
            <SellerPaymentHistory />
          </SellerRoute>
        ),
      },
    ],
  },
]);

export default router;

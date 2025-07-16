import { createBrowserRouter } from 'react-router';
import HomeLayout from './../Layouts/HomeLayout';
import Homepage from '../Components/Home/Homepage';
import AuthLayout from '../Layouts/AuthLayout';
import Login from '../Components/Common/Auth Pages/Login';
import Register from '../Components/Common/Auth Pages/register';
import DashBoardLayouts from '../Layouts/DashBoardLayouts';
import UserPanel from '../Components/Private/Dashboard/UserPanel';
import AdminPanel from './../Components/Private/Dashboard/AdminPanel';
import SellerPanel from './../Components/Private/Dashboard/SellerPanel';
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
        path: 'cart',
        element: <Cart />,
      },
      {
        path: 'checkout/:paymentId',
        element: <Checkout />,
      },
      {
        path: 'invoice/:paymentId',
        element: <Invoice />,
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
    element: <DashBoardLayouts />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <DashboardHome />,
      },
      {
        path: 'user/payment-history',
        element: <UserPaymentHistory />,
      },
      {
        path: 'user-profile',
        element: <UserProfile />,
      },
      {
        path: 'admin/manage-users',
        element: <ManageUsers />,
      },
      {
        path: 'admin/manage-banners',
        element: <ManageBanners></ManageBanners>,
      },
      {
        path: 'admin/manage-category',
        element: <ManageCategory />,
      },
      {
        path: 'admin/manage-all-medicines',
        element: <ManageAllMedicines />,
      },
      {
        path: 'admin/payment-management',
        element: <PaymentManagement />,
      },
      {
        path: 'admin/sales-report',
        element: <SalesReport />,
      },

      // {
      //   path: 'admin',
      //   element: <AdminPanel />,
      // },
      // {
      //   path: 'seller',
      //   element: <SellerPanel />,
      // },
      {
        path: 'seller/add-medicine',
        element: <AddMedicine />,
      },
      {
        path: 'seller/manage-medicines',
        element: <ManageMedicines />,
      },
      {
        path: 'seller/update-medicine/:id',
        element: <UpdateMedicine />,
      },
      {
        path: 'seller/ask-for-advertisement',
        element: <AskForAd />,
      },
      {
        path: 'seller/payment-history',
        element: <SellerPaymentHistory />,
      },
    ],
  },
]);

export default router;

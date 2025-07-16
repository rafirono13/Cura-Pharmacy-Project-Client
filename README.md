# Cura - Modern E-commerce Pharmacy (Frontend)

Welcome to the frontend repository for **Cura**, a modern, multi-vendor e-commerce platform for medicines and healthcare products. This project was built with React, providing a fast, responsive, and intuitive user experience for customers, sellers, and administrators.

**Live Site URL:** [https://cura-pharmacy-client.web.app/](https://cura-pharmacy-client.web.app/)

---

## Key Features

- **Three Dedicated User Roles:** Custom-tailored dashboards and experiences for Users, Sellers, and Admins.
- **Dynamic Shopping Experience:** Users can browse a full shop, filter medicines by category, sort by price, and perform live searches.
- **Complete E-commerce Flow:** A seamless journey from adding items to the cart, proceeding to a secure Stripe checkout, and viewing a downloadable PDF invoice.
- **Interactive Homepage:** Features a dynamic advertisement banner, a "Shop by Category" section, a discounted products slider, and informative content sections.
- **Seller-Specific Dashboard:** Allows sellers to manage their medicine inventory (add/update), view their sales history, and request to have their products featured as advertisements.
- **Comprehensive Admin Dashboard:** Provides full control over the platform, including user management (role changes), category management, payment approvals, and a sales report generator with date-range filtering.
- **Secure Authentication:** Robust user authentication using Firebase, with social login options for Google and GitHub.
- **Protected Routes:** Frontend routes are protected based on user roles (User, Seller, Admin), ensuring users can only access appropriate pages.
- **Responsive Design:** The entire application, including all dashboards, is fully responsive and optimized for mobile, tablet, and desktop views.
- **Efficient Data Handling:** Utilizes TanStack Query for efficient data fetching, caching, and state management, providing a smooth and fast user experience.

---

## Tech Stack & Libraries

- **Framework:** React.js
- **Routing:** React Router
- **Styling:** Tailwind CSS & DaisyUI
- **HTTP Client:** Axios
- **State Management:** TanStack Query & React Context API
- **Authentication:** Firebase Authentication
- **UI Components:** Headless UI, React Icons
- **Sliders:** Swiper.js
- **PDF Generation:** jsPDF & jspdf-autotable
- **Deployment:** Firebase Hosting

---

## Setup & Installation

To run this project locally, follow these steps:

1.  **Clone the repository:**

    ```bash
    git clone <your-frontend-repo-url>
    cd <your-frontend-repo-directory>
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Create a `.env.local` file** in the root of your project and add your Firebase and server configuration:

    ```env
    VITE_FIREBASE_API_KEY=your_firebase_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
    VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
    VITE_FIREBASE_APP_ID=your_firebase_app_id

    VITE_API_URL=http://localhost:5000
    VITE_IMGBB_API_KEY=your_imgbb_api_key
    VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
    ```

4.  **Start the development server:**
    ```bash
    npm run dev
    ```

The application should now be running on `http://localhost:5173`.

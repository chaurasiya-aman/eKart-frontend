import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import { Home } from "./pages/Home";
import { SignUp } from "./pages/SignUp";
import { Login } from "./pages/Login";
import { Verify } from "./pages/Verify";
import { VerifyEmail } from "./pages/VerifyEmail";
import { Toaster } from "./components/ui/sonner";
import GlobalErrorModal from "./components/GlobalErrorModal";
import GlobalLoadingOverlay from "./components/GlobalLoadingOverlay";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import "./App.css";
import Error from "./pages/Error";
import Products from "./pages/Products";
import ProductPage from "./pages/ProductPage";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderPlaced from "./pages/OrderPlaced";
import ChatAI from "./pages/ChatAI";
import Reverify from "./pages/Reverify";
import AddProduct from "./pages/AddProduct";
import AdminSettings from "./components/AdminSetting";
import AllUsers from "./components/AllUsers";
import AdminUserDetails from "./components/AdminUserDetails";
import AdminRoute from "./components/AdminRoute";
import OrdersPage from "./pages/OrdersPage";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/signup",
        element: <SignUp />,
      },
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },
  {
    path: "/verify",
    element: <Verify />,
  },
  {
    path: "/settings",
    element: (
      <>
        <Navbar />
        <AdminRoute><AdminSettings /></AdminRoute>
      </>
    ),
  },
  {
    path: "/addproduct",
    element: (
      <>
        <Navbar />
        <AdminRoute><AddProduct /></AdminRoute>
      </>
    ),
  },
  {
    path: "/re-verify",
    element: <Reverify />,
  },
  {
    path: "/verify/:token",
    element: <VerifyEmail />,
  },
  {
    path: "/profile",
    element: (
      <>
        <Navbar />
        <Profile />
      </>
    ),
  },
  {
    path: "/forgot-password",
    element: (
      <>
        <ForgotPassword />
      </>
    ),
  },
  {
    path: "/all-users",
    element: (
      <>
        <Navbar />
        <AdminRoute><AllUsers /></AdminRoute>
      </>
    ),
  },
  {
    path: "/all-users/:userId",
    element: (
      <>
        <Navbar />
        <AdminRoute><AdminUserDetails /></AdminRoute>
      </>
    ),
  },
  {
    path: "/reset-password",
    element: (
      <>
        <ResetPassword />
      </>
    ),
  },
  {
    path: "/products",
    element: (
      <>
        <Navbar />
        <Products />
      </>
    ),
  },
  {
    path: "/cart",
    element: (
      <>
        <Navbar />
        <Cart />
      </>
    ),
  },
  {
    path: "/orders",
    element: (
      <>
        <Navbar />
        <OrdersPage />
      </>
    ),
  },
  {
    path: "/checkout",
    element: (
      <>
        <Navbar />
        <Checkout />
      </>
    ),
  },
  {
    path: "/order-placed",
    element: (
      <>
        <Navbar />
        <OrderPlaced />
      </>
    ),
  },
  {
    path: "/chat-with-ai",
    element: (
      <>
        <ChatAI />
      </>
    ),
  },
  {
    path: "/product/:id",
    element: (
      <>
        <Navbar />
        <ProductPage />
      </>
    ),
  },
  {
    path: "/error",
    element: (
      <>
        <Error />
      </>
    ),
  },
  {
    path: "*",
    element: (
      <Error
        title="404 - Page Not Found"
        message="The page you are looking for does not exist. or page is under construction"
        code={404}
      />
    ),
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster richColors position="top-center" />
      <GlobalLoadingOverlay />
      <GlobalErrorModal />
    </>
  );
}

export default App;

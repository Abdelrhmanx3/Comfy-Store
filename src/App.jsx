import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  About,
  Cart,
  Checkout,
  Error,
  HomeLayout,
  Landing,
  Login,
  Orders,
  Products,
  Register,
  SingleProduct,
} from "./pages";
import { ErrorElement } from "./components";
import {loader as landingLoader} from "./pages/Landing";
import {loader as singleProductLoader} from "./pages/SingleProduct";
import {loader as proudctsLoader} from "./pages/Products";
import {loader as checkoutLoader} from "./pages/Checkout";
import {loader as ordersLoader} from "./pages/Orders";
// Actions
import {action as registerAction} from "./pages/Register";
import {action as loginAction} from "./pages/Login";
import {action as checkoutAction} from "./components/CheckoutForms";
import {store} from "./store";
const App = () => {
  const queryClient = new QueryClient({
    defaultOptions:{
      queries:{
        staleTime: 1000 * 60 * 5
      }
    }
  })
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout/>,
      errorElement: <Error />,
      children: [
        {
          index:true,
          element: <Landing/>,
          errorElement: <ErrorElement />,
          loader:landingLoader(queryClient)
        },
        {
          path: 'products',
          element: <Products/>,
          errorElement: <ErrorElement />,
          loader: proudctsLoader(queryClient)
        },
        {
          path:'products/:id',
          element: <SingleProduct/>,
          loader: singleProductLoader(queryClient)
        },
        {
          path: 'cart',
          element: <Cart/>,
        },
        {
          path: 'about',
          element: <About/>,
        },
        {
          path: 'checkout',
          element: <Checkout/>,
          loader: checkoutLoader(store),
          action: checkoutAction (store, queryClient)
        },
        {
          path: 'orders',
          element: <Orders/>,
          loader:ordersLoader(store, queryClient)
        },
      ]
    },
    {
      path: "/login",
      element: <Login/>,
      errorElement: <Error />,
      action : loginAction(store)
    },
    {
      path: "/register",
      element: <Register/>,
      errorElement:<Error/>,
      action : registerAction,
    },
  ]);
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router}></RouterProvider>
    </QueryClientProvider>
  );
};

export default App;

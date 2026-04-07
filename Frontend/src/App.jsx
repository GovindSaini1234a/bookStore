import { Home } from "./components/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Course } from "./components/Course";
import { Contact } from "./components/Contact";
import { About } from "./components/About";
import Layout from "./components/Layout";
import { Login } from "./components/Login";
import Signup from "./components/Signup";

function App() {
   const router= createBrowserRouter([
    {
      path: "/",
      element: <Layout/>, // ✅ Wrap everything
      children: [
        { path: "/", element: <Home /> },
        { path: "/course", element: <Course /> },
        { path: "/contact", element: <Contact /> },
        { path: "/about", element: <About /> },
      ],
    },
    { path:"/login", element:<Login/>},
    {path:"/signup", element:<Signup/>},
    {path:"*",element:<h1 className="text-3xl text-center mt-20">404 Not Found</h1>}
    ]);
  return(
    <>
     <RouterProvider router={router}/>
    </>
  );
}

export default App;

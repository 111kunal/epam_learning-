
import { createBrowserRouter, RouterProvider, Routes } from "react-router"
import Dashboard from './components/Dashboard';
import Home from "./components/Home";
import About from "./components/About";
import Navbar from "./components/Navbar";

const router = createBrowserRouter([
  {
    path:"/",
    element:<div>
      <Navbar/>
      <Home/>
    </div>,
  },
  {
    path:"/About",
    element: <div>
      <Navbar/>
      <About />
    </div>,
  },
  {
    path:"/Dashboard",
    element: <div>
      <Navbar/>
      <Dashboard />
    </div>,
  }
]);


function App() {
  

  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App

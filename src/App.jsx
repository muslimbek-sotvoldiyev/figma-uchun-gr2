import { Route, Routes } from "react-router-dom"
import Login from "./pages/login"
import Register from "./pages/register"
import ProtectodRoute from "./components/protectedRoute"
import Home from "./pages/home"
import Userlist from "./pages/userlist"
import ProductList from "./pages/productlist"

function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        <Route element={<ProtectodRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Userlist />} />
          <Route path="/products" element={<ProductList />} />
        </Route>
      </Routes>

    </>
  )
}

export default App
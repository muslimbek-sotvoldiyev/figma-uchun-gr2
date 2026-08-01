import { Route, Routes } from "react-router-dom"
import Login from "./pages/login"
import Home from "./pages/home"
import Register from "./pages/register"
import ProtectodRoute from "./components/protectedRoute"

function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        <Route element={<ProtectodRoute />}>
          <Route path="/" element={<Home />} />
        </Route>
      </Routes>

    </>
  )
}

export default App
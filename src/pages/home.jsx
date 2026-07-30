import { useEffect, useState } from "react"
import api from "../api/api"
import { toast, ToastContainer } from "react-toastify"
import axios from "axios"
function Home() {
  const [users, setUsers] = useState([])
  const [name, setName] = useState("")
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")

  useEffect(() => {
    async function fetchData() {
      const response = await axios.get("https://user-crud2-production.up.railway.app/users", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
        },
      })
      setUsers(response.data)
    }
    fetchData()
  }, [])

  function handleSubmit(event) {
    event.preventDefault()
    console.log(name, username, email)
    const newUser = {
      name: name,
      username: username,
      email: email,
    }
    const addUser = async () => {
      try {
        const response = await axios.post("https://user-crud2-production.up.railway.app/users", newUser, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
          },
        })
        setUsers([...users, response.data.user])
        setName("")
        setUsername("")
        setEmail("")
        toast.success("user muvaffaqiyatli qo'shildi")
      } catch (error) {
        console.error("Error adding user:", error)
      }
    }
    addUser()
  }
  return (
    <>

      <div className='w-9/12 mx-auto my-5 p-5 bg-gray-200 rounded-lg'>
        <form id="addUserForm" onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" className='border border-gray-300 rounded-md p-2 m-2'
            value={name} onChange={(e) => setName(e.target.value)} />
          <input type="text" placeholder="Username" className='border border-gray-300 rounded-md p-2 m-2'
            value={username} onChange={(e) => setUsername(e.target.value)} />
          <input type="text" placeholder="Email" className='border border-gray-300 rounded-md p-2 m-2'
            value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type="submit" className='bg-blue-500 text-white rounded-md p-2 m-2'>Add User</button>
        </form>
      </div>

      {users.map((value) => (
        <div key={value.id} className='w-9/12 mx-auto my-5 p-5 bg-gray-200 rounded-lg'>
          <h1>{value.name}</h1>
          <h1>{value.username}</h1>
          <h1>{value.email}</h1>
        </div>
      ))}
      <ToastContainer position="bottom-right" />
    </>
  )
}

export default Home
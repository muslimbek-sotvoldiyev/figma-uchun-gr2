import { useEffect, useState } from "react"
import api from "../api/api"
import { toast, ToastContainer } from "react-toastify"
import axios from "axios"
function Home() {
  const [users, setUsers] = useState([])
  const [name, setName] = useState("")
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [userid, setUserid] = useState(null)
  const [update, setUpdate] = useState(false)

  useEffect(() => {
    async function fetchData() {
      const response = await api.get("/users", {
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
        const token = localStorage.getItem("accesstoken")
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

        let response

        if (!update) {
          response = await api.post("/users", newUser, config)
          setUsers([...users, response.data.user])
          toast.success("User muvaffaqiyatli qo'shildi")
        } else {
          response = await api.put(`/users/${userid}`, newUser, config)
          setUsers(
            users.map((user) =>
              user.id === userid ? response.data.user : user
            )
          )
          toast.success("User muvaffaqiyatli yangilandi")
        }

        // Formani tozalash
        setName("")
        setUsername("")
        setEmail("")
      } catch (error) {
        console.error("Error saving user:", error)
        toast.error("Xatolik yuz berdi")
      }
    }

    addUser()
  }

  function DeleteUser(id) {
    const DeleteUserr = async () => {
      try {
        const response = await api.delete(`/users/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
          },
        })
        console.log(response.data);

        setUsers(users.filter((value) => { return value.id != id }))
        setName("")
        setUsername("")
        setEmail("")
        toast.warning("user muvaffaqiyatli ochirildi")
      } catch (error) {
        console.error("Error adding user:", error)
      }
    }
    DeleteUserr()
  }

  function EditUser(id) {


    const GetuserByid = async () => {
      const response = await api.get(`/users/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
        },
      })
      setName(response.data.name)
      setUsername(response.data.username)
      setEmail(response.data.email)
      setUpdate(true)
      setUserid(id)
    }
    GetuserByid()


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
          <button type="submit" className='bg-blue-500 text-white rounded-md p-2 m-2'>{update ?  "updateUser":"Add User"}</button>
        </form>
      </div>

      {users.map((value) => (
        <div key={value.id} className='w-9/12 mx-auto my-5 p-5 bg-gray-200 rounded-lg flex justify-between'>
          <div>
            <h1>{value.name}</h1>
            <h1>{value.username}</h1>
            <h1>{value.email}</h1>
          </div>
          <div className="flex gap-3">
            <button className="text-red-600" onClick={() => { DeleteUser(value.id) }} >ochirish</button>
            <button className="text-yellow-600" onClick={() => { EditUser(value.id) }} >tahrirlash</button>

          </div>
        </div>
      ))}
      <ToastContainer position="bottom-right" />
    </>
  )
}

export default Home
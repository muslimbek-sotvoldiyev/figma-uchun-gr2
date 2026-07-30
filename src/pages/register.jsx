import api from "@/api/api"
import { useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"

export default function Register() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [username, setUsername] = useState("")
    const [name, setName] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Email:", email)
        console.log("Password:", password)
        console.log("Username:", username)
        console.log("Name:", name)

        let newUser = {
            email: email,
            password: password,
            username: username,
            name: name
        }

          const registerUser = async () => {
      try {
        const response = await api.post("/auth/register", newUser)
        console.log("User added:", response.data)

        toast.success("user muvaffaqiyatli qo'shildi")
      } catch (error) {
        console.error("Error adding user:", error)
      }
    }
    registerUser()
    }

    return (
        <>
            <div className='w-9/12 mx-auto my-5 p-5 bg-gray-200 rounded-lg'>
                <h1 className='text-center text-2xl font-bold'>Register Page</h1>
            </div>
            <form className='w-9/12 mx-auto my-5 p-5 bg-gray-200 rounded-lg' onSubmit={handleSubmit}>
                <div className='mb-4'>
                    <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='email'>
                        username
                    </label>
                    <input className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline' id='username' type='text' placeholder='username' value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div className='mb-4'>
                    <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='name'>
                        name
                    </label>
                    <input className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline' id='name' type='text' placeholder='name' value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className='mb-4'>
                    <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='email'>
                        email
                    </label>
                    <input className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline' id='email' type='email' placeholder='email' value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className='mb-4'>
                    <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='password'>
                        Password
                    </label>
                    <input className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline' id='password' type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <div className='flex items-center justify-between'>
                    <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline' type='submit'>
                        Sign In
                    </button>
                </div>
            <div><Link to='/login' className='inline-block text-sm text-blue-500 hover:text-blue-700 text-center'>
                        Already have an account? Login here
                    </Link></div>
            </form>
        </>
    )

}
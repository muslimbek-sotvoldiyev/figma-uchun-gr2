import api from "@/api/api"
import { useEffect, useState } from "react"
import { Navigate, Outlet } from "react-router-dom"

export default function ProtectedRoute() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const token = localStorage.getItem("accesstoken")

    useEffect(() => {
        async function getMe() {
            if (!token) {
                setLoading(false)
                return
            }

            try {
                const response = await api.get("/auth/me",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                )
                setUser(response.data)
            } catch (error) {
                console.error("Auth xatosi:", error.message)
                localStorage.removeItem("accesstoken")
                setUser(null)
            } finally {
                setLoading(false)
            }
        }

        getMe()
    }, [token])

    if (loading) {
        return <div>Loading...</div>
    }

    if (!token || !user) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}

// git checkout main
// git pull origin main
// git checkout ozingiz branchingiz
// git merge origin main
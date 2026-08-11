import { useNavigate } from "react-router-dom"
import { Users, Package, ArrowRight } from "lucide-react"

function Home() {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-slate-950 text-white">
            <div className="mx-auto max-w-6xl px-6 py-16">

                {/* Header */}
                <div className="mb-12">
                    <p className="mb-2 text-sm font-medium text-blue-400">
                        Dashboard
                    </p>

                    <h1 className="text-4xl font-bold tracking-tight">
                        Xush kelibsiz 👋
                    </h1>

                    <p className="mt-3 max-w-xl text-slate-400">
                        Tizimdagi foydalanuvchilar va mahsulotlarni boshqarish
                        uchun kerakli bo‘limni tanlang.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid gap-6 md:grid-cols-2">

                    {/* Users */}
                    <button
                        onClick={() => navigate("/users")}
                        className="group rounded-2xl border border-slate-800 bg-slate-900 p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-slate-900/80 hover:shadow-2xl hover:shadow-blue-500/10"
                    >
                        <div className="flex items-start justify-between">
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                <Users size={28} />
                            </div>

                            <ArrowRight
                                size={22}
                                className="text-slate-600 transition-all group-hover:translate-x-1 group-hover:text-blue-400"
                            />
                        </div>

                        <h2 className="mt-7 text-2xl font-semibold">
                            Foydalanuvchilar
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Tizimdagi barcha foydalanuvchilar ro‘yxatini
                            ko‘rish va boshqarish.
                        </p>

                        <div className="mt-6 text-sm font-medium text-blue-400">
                            Userlar ro‘yxatini ko‘rish →
                        </div>
                    </button>

                    {/* Products */}
                    <button
                        onClick={() => navigate("/products")}
                        className="group rounded-2xl border border-slate-800 bg-slate-900 p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:bg-slate-900/80 hover:shadow-2xl hover:shadow-purple-500/10"
                    >
                        <div className="flex items-start justify-between">
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                                <Package size={28} />
                            </div>

                            <ArrowRight
                                size={22}
                                className="text-slate-600 transition-all group-hover:translate-x-1 group-hover:text-purple-400"
                            />
                        </div>

                        <h2 className="mt-7 text-2xl font-semibold">
                            Mahsulotlar
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Barcha mahsulotlarni ko‘rish, qo‘shish va
                            boshqarish.
                        </p>

                        <div className="mt-6 text-sm font-medium text-purple-400">
                            Productlar ro‘yxatini ko‘rish →
                        </div>
                    </button>

                </div>
            </div>
        </div>
    )
}

export default Home
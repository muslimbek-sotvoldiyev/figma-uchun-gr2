import { useEffect, useState } from "react"
import api from "../api/api"
import { toast, ToastContainer } from "react-toastify"
import { useGetProductQuery } from "@/lib/service/productApi"
function ProductList() {
    const {data:products = []} = useGetProductQuery()
    const [name, setName] = useState("")
    const [price, setPrice] = useState(0)
    const [description, setDescription] = useState("")
    const [quantity, setQuantity] = useState(0)
    const [productid, setProductid] = useState("")
    const [update, setUpdate] = useState(false)

    function handleSubmit(event) {
        event.preventDefault()

        const newProduct = { 
            name: name,
            price: Number(price),
            description: description,
            quantity: Number(quantity)
        }
        console.log("newProduct: ", newProduct);

        const addProduct = async () => {
            try {
                const token = localStorage.getItem("accesstoken")
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }

                let response

                if (!update) {
                    response = await api.post("/products", newProduct, config)
                    setProduct([...products, response.data.product])
                    toast.success("product muvaffaqiyatli qo'shildi")
                } else {
                    response = await api.put(`/products/${productid}`, newProduct, config)
                    setProduct(
                        products.map((product) =>
                            product.id === productid ? response.data.product : product
                        )
                    )
                    toast.success("product muvaffaqiyatli yangilandi")
                }

                setName("")
                setPrice(0)
                setDescription("")
                setQuantity(0)
            } catch (error) {
                console.error("Error saving product:", error)
                toast.error("Xatolik yuz berdi")
            }
        }
        addProduct()
    }

    function DeleteProduct(id) {
        const DeleteProductr = async () => {
            try {
                const response = await api.delete(`/products/${id}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
                    },
                })
                console.log(response.data);

                setProduct(products.filter((value) => { return value.id != id }))
                setName("")
                setPrice(0)
                setDescription("")
                setQuantity(0)
                toast.warning("product muvaffaqiyatli ochirildi")
            } catch (error) {
                console.error("Error adding product:", error)
            }
        }
        DeleteProductr()
    }

    function EditProduct(id) {
        const GetproductByid = async () => {
            const response = await api.get(`/products/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
                },
            })
            setName(response.data.name)
            setPrice(response.data.price)
            setDescription(response.data.description)
            setQuantity(response.data.quantity)
            setUpdate(true)
            setProductid(id)
        }
        GetproductByid()


    }
    return (
        <>

            <div className='w-9/12 mx-auto my-5 p-5 bg-gray-200 rounded-lg'>
                <form id="addProductForm" onSubmit={handleSubmit}>
                    <input type="text" placeholder="Name" className='border border-gray-300 rounded-md p-2 m-2'
                        value={name} onChange={(e) => setName(e.target.value)} />
                    <input type="number" placeholder="price" className='border border-gray-300 rounded-md p-2 m-2'
                        value={price} onChange={(e) => setPrice(e.target.value)} />
                    <input type="text" placeholder="description" className='border border-gray-300 rounded-md p-2 m-2'
                        value={description} onChange={(e) => setDescription(e.target.value)} />
                    <input type="number" placeholder="quantity" className='border border-gray-300 rounded-md p-2 m-2'
                        value={quantity} onChange={(e) => setQuantity(e.target.value)} />
                    <button type="submit" className='bg-blue-500 text-white rounded-md p-2 m-2'>{update ? "updateProduct" : "Add Product"}</button>
                </form>
            </div>

            {products.map((value) => (
                <div
                    key={value.id}
                    className="group mx-auto my-4 w-full max-w-5xl rounded-2xl border border-slate-800 bg-slate-900 p-5 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-slate-700 hover:shadow-xl"
                >
                    <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                        {/* Product info */}
                        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                            <div>
                                <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                                    Mahsulot
                                </p>
                                <h2 className="font-semibold text-white">
                                    {value.name}
                                </h2>
                            </div>

                            <div>
                                <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                                    Narxi
                                </p>
                                <p className="font-semibold text-green-400">
                                    {value.price} so'm
                                </p>
                            </div>

                            <div>
                                <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                                    Miqdori
                                </p>
                                <p className="font-semibold text-blue-400">
                                    {value.quantity} dona
                                </p>
                            </div>

                            <div>
                                <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                                    Tavsif
                                </p>
                                <p className="line-clamp-1 text-sm text-slate-300">
                                    {value.description}
                                </p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 border-t border-slate-800 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">

                            <button
                                onClick={() => DeleteProduct(value.id)}
                                className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500 hover:text-white"
                            >
                                O‘chirish
                            </button>

                            <button
                                onClick={() => EditProduct(value.id)}
                                className="rounded-lg border border-yellow-500/20 bg-yellow-500/10 px-4 py-2 text-sm font-medium text-yellow-400 transition hover:bg-yellow-500 hover:text-white"
                            >
                                Tahrirlash
                            </button>

                        </div>

                    </div>
                </div>
            ))}


            <ToastContainer position="bottom-right" />
        </>
    )
}

export default ProductList
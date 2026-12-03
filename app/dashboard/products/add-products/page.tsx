"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import api from "@/lib/api"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import toast from "react-hot-toast"

export default function AddProductPage() {

    const router = useRouter()

    const [isLoading, setIsLoading] = useState(false)

    const [sku, setSku] = useState("")
    const [name, setName] = useState("")
    const [altNames, setAltNames] = useState([])
    const [description, setDescription] = useState("")
    const [stock, setStock] = useState("0")
    const [price, setPrice] = useState("0")
    const [status, setStatus] = useState("ACTIVE")
    const [compareAtPrice, setCompareAtPrice] = useState("0")
    const [brand, setBrand] = useState("")
    const [model, setModel] = useState("")

    const [media, setMedia] = useState([
        {
            "url": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800",
            "type": "IMAGE"
        },
        {
            "url": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
            "type": "IMAGE"
        }
    ])

    // async function addProduct() {
    //     setIsLoading(true)
    //     try{
    //         const stockInNumber = parseInt(stock)
    //         const priceInNumber = parseFloat(price)
    //         const compareAtPriceInNumber = parseFloat(compareAtPrice)

    //         const productData = {
    //             sku : sku,
    //             name : name,
    //             altNames : altNames,
    //             description : description,
    //             stock : stock,
    //             status : status,
    //             price : price,
    //             compareAtPrice : compareAtPrice,
    //             brand : brand,
    //             model : model,
    //             media : media
    //         }
    //         await api.post("/api/products", productData)
    //         toast.success("Product added successfully")
    //         router.push("/dashboard/products")

    //     }catch(error){
    //         console.error("Error adding product : ",error)
    //     }
    //     setIsLoading(false)
    // }


        async function addProduct() {
            setIsLoading(true)

            try {
                const productData = {
                    sku: sku.trim(),
                    name: name.trim(),
                    altNames: altNames,
                    description: description.trim(),
                    stock: Number(stock),
                    status: status,
                    price: Number(price),
                    compareAt: compareAtPrice.trim() === "" ? null : Number(compareAtPrice),
                    brand: brand.trim() || null,
                    model: model.trim() || null,
                    media: media
                }

                console.log("Product Data:", productData)

                await api.post("/api/products", productData)

                toast.success("Product added successfully")
                router.push("/dashboard/products")

            } catch (error: any) {
                console.error("Error adding product:", error.response?.data || error)

                toast.error(
                    error.response?.data?.message || "Failed to add product"
                )

            } finally {
                setIsLoading(false)
            }
        }


    return (

        <div className="w-full min-h-full space-y-5 pb-8">

            {/* Sticky Header */}
            <div className="sticky top-16 z-20 w-full rounded-lg border bg-gray-100/95 dark:bg-muted/95 dark:text-white backdrop-blur-md shadow-sm p-4 sm:p-5">

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    {/* Header Information */}
                    <div className="space-y-1">
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                            Add Product
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Manage and organize your product inventory.
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 sm:flex sm:items-center gap-3">

                        <Link
                            href="/dashboard/products"
                            className="w-full sm:w-auto"
                        >
                            <Button className="w-full sm:min-w-32 h-10" onClick={addProduct} disabled={isLoading}>
                                {
                                    isLoading&&<Spinner/>
                                }
                                {
                                    isLoading?"Saving Product":"Save Product"
                                }                                
                            </Button>
                        </Link>

                        <Link
                            href="/dashboard/products"
                            className="w-full sm:w-auto"
                        >
                            <Button
                                variant="outline"
                                className="w-full sm:min-w-24 h-10 border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                            >
                                Cancel
                            </Button>
                        </Link>

                    </div>

                </div>

            </div>


            {/* Product Information */}
            <div className="w-full rounded-lg border bg-white dark:bg-muted/50 dark:text-white shadow-sm p-4 sm:p-6">

                <div className="mb-6">
                    <h2 className="text-lg font-semibold">
                        Product Information
                    </h2>

                    <p className="text-sm text-muted-foreground mt-1">
                        Enter the basic information about your product.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                    {/* SKU */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="sku">SKU</Label>

                        <Input
                            id="sku"
                            placeholder="e.g. SAL001"
                            className="h-10"
                            value={sku}
                            onChange={(e) => setSku(e.target.value)}
                        />
                    </div>


                    {/* Product Name */}
                    <div className="flex flex-col gap-2 md:col-span-1 xl:col-span-2">
                        <Label htmlFor="name">Product Name</Label>

                        <Input
                            id="name"
                            placeholder="Enter product name"
                            className="h-10"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>


                    {/* Description */}
                    <div className="flex flex-col gap-2 md:col-span-2 xl:col-span-3">
                        <Label htmlFor="description">Description</Label>

                        <Textarea
                            id="description"
                            placeholder="Write a detailed product description..."
                            className="min-h-32 resize-y"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                </div>

            </div>


            {/* Inventory & Pricing */}
            <div className="w-full rounded-lg border bg-white dark:bg-muted/50 dark:text-white shadow-sm p-4 sm:p-6">

                <div className="mb-6">
                    <h2 className="text-lg font-semibold">
                        Inventory & Pricing
                    </h2>

                    <p className="text-sm text-muted-foreground mt-1">
                        Configure product availability and pricing details.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                    {/* Stock */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="stock">Stock Quantity</Label>

                        <Input
                            id="stock"
                            type="number"
                            min="0"
                            placeholder="0"
                            className="h-10"
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                        />
                    </div>


                    {/* Price */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="price">Selling Price</Label>

                        <Input
                            id="price"
                            type="number"
                            min="0"
                            placeholder="0.00"
                            className="h-10"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </div>


                    {/* Compare At Price */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="compareAtPrice">Compare At Price</Label>

                        <Input
                            id="compareAtPrice"
                            type="number"
                            min="0"
                            placeholder="0.00"
                            className="h-10"
                            value={compareAtPrice}
                            onChange={(e) => setCompareAtPrice(e.target.value)}
                        />

                        <p className="text-xs text-muted-foreground">
                            Original price before discount.
                        </p>
                    </div>

                </div>

            </div>


            {/* Brand & Model */}
            <div className="w-full rounded-lg border bg-white dark:bg-muted/50 dark:text-white shadow-sm p-4 sm:p-6">

                <div className="mb-6">
                    <h2 className="text-lg font-semibold">
                        Brand & Model
                    </h2>

                    <p className="text-sm text-muted-foreground mt-1">
                        Add manufacturer and model information.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    {/* Brand */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="brand">Brand</Label>

                        <Input
                            id="brand"
                            placeholder="Enter brand name"
                            className="h-10"
                            value={brand}
                            onChange={(e) => setBrand(e.target.value)}
                        />
                    </div>


                    {/* Model */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="model">Model</Label>

                        <Input
                            id="model"
                            placeholder="Enter model name"
                            className="h-10"
                            value={model}
                            onChange={(e) => setModel(e.target.value)}
                        />
                    </div>

                </div>

            </div>

        </div>

    )

}

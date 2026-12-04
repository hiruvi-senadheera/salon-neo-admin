"use client"

import { Button } from "@/components/ui/button"
import DeleteProducts from "@/components/delete-products"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import api from "@/lib/api"
import { Pen, Plus } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"

function DashboardProducts(){

  const [products, setProducts] = useState([])

  const parameters = useSearchParams()

  const [pagination, setPagination] = useState(
    {
      pageNumber : parameters.get("pageNumber") || 1,
      pageSize : parameters.get("pageSize") || 10,
      totalCount : 0,
      totalPages : 0
    }
  )

  useEffect(()=>{
    api.get("/api/products",{
      params : {
        pageNumber : Number(parameters.get("pageNumber")) || 1,
        pageSize : Number(parameters.get("pageSize")) || 10
      }
    }).then(
      (res)=>{
        setProducts(res.data.products)
        setPagination(res.data.pagination)
      }
    )
  },[parameters])

  return(
    <div className="w-full h-full space-y-2 ">

      <div className="w-full rounded-lg border bg-gray-100 dark:bg-muted/50 dark:text-white shadow-sm p-5 sm:p-6">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          {/* Left Section */}
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Products
            </h1>

            <p className="text-sm text-muted-foreground">
              Manage and organize your product inventory.
            </p>
          </div>


          {/* Right Section */}
          <div className="grid grid-cols-2 sm:flex sm:items-center gap-3">

            {/* Total Products Card */}
            <div className="rounded-lg border bg-muted/30 px-4 py-3 min-w-32">
              <p className="text-xs text-muted-foreground font-medium">
                Total Products
              </p>

              <p className="text-xl font-bold mt-1">
                {pagination.totalCount}
              </p>
            </div>


            {/* Current Page Card */}
            <div className="rounded-lg border bg-muted/30 px-4 py-3 min-w-32">
              <p className="text-xs text-muted-foreground font-medium">
                Current Page
              </p>

              <p className="text-xl font-bold mt-1">
                {pagination.pageNumber}
                <span className="text-sm text-muted-foreground font-normal">
                  {" "}/ {pagination.totalPages}
                </span>
              </p>
            </div>


            {/* Add Product Button */}
            <Link
              href="/dashboard/products/add-products"
              className="col-span-2 sm:col-span-1"
            >
              <Button className="w-full gap-2">
                <Plus className="w-4 h-4" />
                Add Product
              </Button>
            </Link>

          </div>

        </div>

      </div>

      <div className="w-full overflow-x-auto rounded-lg border  shadow-sm">

        <Table>

          <TableHeader>
            <TableRow className="bg-gray-100 dark:bg-muted/50 border-b">

              <TableHead className="w-16 font-semibold text-gray-700"></TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-white">SKU</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-white">Name</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-white">Stock</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-white">Status</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-white">Price</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-white">Compare At</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-white">Brand</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-white">Model</TableHead>
              <TableHead className="font-semibold text-gray-700 dark:text-white">Actions</TableHead>

            </TableRow>
          </TableHeader>

          <TableBody>
            {
              products.map(
                (item,index)=>{
                  return(
                    <TableRow key={index} className="hover:bg-gray-100 dark:hover:bg-muted/50  transition-colors">

                      <TableCell className="p-3">
                        <img src={item.media?.[0]?.url || "/placeholder.png"} alt={item.name} className="w-12 h-12 object-cover rounded-lg border"/>
                      </TableCell>

                      <TableCell className="font-medium text-gray-400 whitespace-nowrap">{item.sku}</TableCell>
                      <TableCell className="font-medium text-gray-400 whitespace-nowrap">{item.name}</TableCell>
                      <TableCell className="text-gray-400">{item.stock}</TableCell>
                      <TableCell className="text-gray-400">{item.status}</TableCell>
                      <TableCell className="font-medium text-gray-400">{item.price}</TableCell>
                      <TableCell className="text-gray-400">{item.compareAt}</TableCell>
                      <TableCell className="text-gray-400">{item.brand}</TableCell>
                      <TableCell className="text-gray-400">{item.model}</TableCell>
                      <TableCell>
                        <div className="flex justify-center items-center gap-4 px-2">
                          <Link href = {"/dashboard/products/edit-products?productId="+item.id}>
                            <Pen/>
                          </Link> 
                           <DeleteProducts product={item}/>                       
                        </div>
                      </TableCell>

                    </TableRow>
                  )
                }
              )
            }
          </TableBody>

        </Table>

      </div>

      <Pagination>

        <PaginationContent>

          <PaginationItem>
            <PaginationPrevious
              href={`/dashboard/products?pageSize=${pagination.pageSize}&pageNumber=${Number(pagination.pageNumber) - 1}`}
              className={Number(pagination.pageNumber) <= 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
            />
          </PaginationItem>

          {
            Array.from({length: pagination.totalPages}, (_, index) => index + 1).map(
              (page)=>{
                return(
                  <PaginationItem key={page}>
                    <PaginationLink
                      href={`/dashboard/products?pageSize=${pagination.pageSize}&pageNumber=${page}`}
                      isActive={Number(pagination.pageNumber) === page}
                      className="cursor-pointer"
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                )
              }
            )
          }

          <PaginationItem>
            <PaginationNext
              href={`/dashboard/products?pageSize=${pagination.pageSize}&pageNumber=${Number(pagination.pageNumber) + 1}`}
              className={
                Number(pagination.pageNumber) >= pagination.totalPages
                  ? "pointer-events-none opacity-50"
                  : "cursor-pointer"
              }
            />
          </PaginationItem>

        </PaginationContent>

      </Pagination>

    </div>
  )

}



export default function ProductsPageWrapper(){
  return(
    <Suspense fallback={<h1>Loading...</h1>}>
      <DashboardProducts/>
    </Suspense>    
  )
}
"use client"

import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import api from "@/lib/api"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function DashboardProducts(){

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
    <div className="w-full h-full space-y-6">

      <div className="w-full overflow-x-auto rounded-lg border bg-white shadow-sm">

        <Table>

          <TableHeader>
            <TableRow className="bg-gray-100 hover:bg-gray-100 border-b">

              <TableHead className="w-16 font-semibold text-gray-700"></TableHead>
              <TableHead className="font-semibold text-gray-700">SKU</TableHead>
              <TableHead className="font-semibold text-gray-700">Name</TableHead>
              <TableHead className="font-semibold text-gray-700">Stock</TableHead>
              <TableHead className="font-semibold text-gray-700">Status</TableHead>
              <TableHead className="font-semibold text-gray-700">Price</TableHead>
              <TableHead className="font-semibold text-gray-700">Compare At</TableHead>
              <TableHead className="font-semibold text-gray-700">Brand</TableHead>
              <TableHead className="font-semibold text-gray-700">Model</TableHead>
              <TableHead className="font-semibold text-gray-700">Actions</TableHead>

            </TableRow>
          </TableHeader>

          <TableBody>
            {
              products.map(
                (item,index)=>{
                  return(
                    <TableRow key={index} className="hover:bg-gray-50 transition-colors">

                      <TableCell className="p-3">
                        <img src={item.media?.[0]?.url || "/placeholder.png"} alt={item.name} className="w-12 h-12 object-cover rounded-lg border"/>
                      </TableCell>

                      <TableCell className="font-medium text-gray-600 whitespace-nowrap">{item.sku}</TableCell>
                      <TableCell className="font-medium text-gray-900 whitespace-nowrap">{item.name}</TableCell>
                      <TableCell className="text-gray-600">{item.stock}</TableCell>
                      <TableCell className="text-gray-600">{item.status}</TableCell>
                      <TableCell className="font-medium text-gray-700">{item.price}</TableCell>
                      <TableCell className="text-gray-600">{item.compareAt}</TableCell>
                      <TableCell className="text-gray-600">{item.brand}</TableCell>
                      <TableCell className="text-gray-600">{item.model}</TableCell>
                      <TableCell></TableCell>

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

"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import api from "@/lib/api"
import { Trash } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import toast from "react-hot-toast"

export default function DeleteProducts({ product }: {product:any}) {

  const [productName, setProductName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  async  function ProductDelete(){

      if(productName != product.name){
        toast.error("Product name doesn't match. Please type the correct name")
        return
      }
      setIsLoading(true)

      try{
        await api.delete(`/api/products`,{
          params : {
            id: product.id
          }
        })
        toast.success(`Product ${product.name} deleted successfully`)
        setIsLoading(false)
        setIsOpen(false)
        router.refresh()
      }catch(error){
        toast.error("Failed to delete product. Please try again.")
      }
      setIsLoading(false)

  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger render={
          <button type="button" className="cursor-pointer">
            <Trash size={18} />
          </button>
        } />
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete Product</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the product "{product.name}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Product Name</Label>
              <Input id="name-1" name="name" value={productName} onChange={(e)=>setProductName(e.target.value)}/>
              <Label htmlFor="name-1" className="text-red-600">Type the product name to confirm deletion</Label>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button className="bg-red-500 hover:bg-red-800 dark:text-white" onClick={ProductDelete} disabled={isLoading}>{isLoading? "Deleting..." : "Confirm"}</Button>
          </DialogFooter>
        </DialogContent>
    </Dialog>
  )
}




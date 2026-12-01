"use client"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import axios from "axios"
import api from "@/lib/api"
import toast from "react-hot-toast"

export default function Home() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function handleLogin(){

    try{
      const response = await api.post("/api/auth",
        {
          email: email,
          password: password
        }
      )

      if(response.data.role === "ADMIN"){
        window.location.href = "/dashboard"
      }else{
        toast.error("You are not authorized to access this page")
      }
    }catch(error){
        if(axios.isAxiosError(error)){
            toast.error(
                error.response?.data?.message || "Login failed"
            )
        }else{
            toast.error("Something went wrong")
        }
    }

  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
          <Card className="w-100">
            <CardHeader>
              <CardTitle>Login</CardTitle>
              <CardDescription>
                Login to your admin dashboard
              </CardDescription>
              <CardAction>
                <Button variant="link">Sign Up</Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <form>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="email-spacing">Email</Label>
                    <Input
                      id="email-spacing"
                      type="email"
                      placeholder="m@example.com"
                      required
                      value={email}
                      onChange={(e)=>setEmail(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center">
                      <Label htmlFor="password-spacing">Password</Label>
                      <a
                        href="#"
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                      >
                        Forgot your password?
                      </a>
                    </div>
                    <Input id="password-spacing" type="password" required 
                    value={password}
                      onChange={(e)=>setPassword(e.target.value)}/>
                  </div>
                </div>
              </form>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <Button type="submit" className="w-full" onClick={handleLogin}>
                Login
              </Button>
              <Button variant="outline" className="w-full">
                Login with Google
              </Button>
            </CardFooter>
          </Card>
      </main>
    </div>
  );
}

"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Login() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [error, setError] = useState("")

    async function handleSubmit(e) {
        e.preventDefault()
        const response = await fetch("http://localhost:8000/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email })
        })

        if (!response.ok) {
            setError("Email negasit")
            return
        }

        const user = await response.json()
        localStorage.setItem("user", JSON.stringify(user))
        router.push("/")
    }

    return (
        <main className="p-8 max-w-sm mx-auto mt-20">
            <h1 className="text-2xl font-bold mb-6">Login</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                    <label className="block mb-1">Email</label>
                    <input
                        type="email"
                        className="border w-full p-2 rounded"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                {error && <p className="text-red-600">{error}</p>}
                <button type="submit" className="bg-blue-600 text-white py-2 rounded">
                    Intră
                </button>
            </form>
        </main>
    )
}

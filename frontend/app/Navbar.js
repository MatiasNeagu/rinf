"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"

export default function Navbar() {
    const router = useRouter()
    const pathname = usePathname()
    const [user, setUser] = useState(null)

    useEffect(() => {
        const stored = localStorage.getItem("user")
        if (stored) setUser(JSON.parse(stored))
    }, [])

    if (pathname === "/login") return null

    function logout() {
        localStorage.removeItem("user")
        router.push("/login")
    }

    return (
        <nav className="bg-gray-800 text-white px-8 py-3 flex justify-between items-center">
            <Link href="/" className="font-bold text-lg">Onboarding System</Link>
            {user ? (
                <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-300">{user.name} — <strong>{user.role}</strong></span>
                    <button onClick={logout} className="bg-red-600 px-3 py-1 rounded text-sm">
                        Logout
                    </button>
                </div>
            ) : (
                <Link href="/login" className="text-sm underline">Login</Link>
            )}
        </nav>
    )
}

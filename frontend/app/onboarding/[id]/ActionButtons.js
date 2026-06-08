"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

const STATUS_ROLE = {
    PENDING_MANAGER_REVIEW: "MANAGER",
    PENDING_FINANCE_REVIEW: "FINANCE",
    PENDING_IT_REVIEW: "IT",
}

export default function ActionButtons({ id, status }) {
    const router = useRouter()
    const [user, setUser] = useState(null)

    useEffect(() => {
        const stored = localStorage.getItem("user")
        if (stored) setUser(JSON.parse(stored))
    }, [])

    async function performAction(action) {
        await fetch(`http://localhost:8000/onboarding/${id}/action`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-User-Id": user.id
            },
            body: JSON.stringify({ action, comment: "" })
        })
        router.refresh()
    }

    const requiredRole = STATUS_ROLE[status]
    if (!requiredRole) {
        return <p className="text-gray-500">Status: {status} — nicio acțiune disponibilă.</p>
    }

    if (!user) {
        return <p className="text-gray-500">Se încarcă...</p>
    }

    if (user.role !== requiredRole) {
        return <p className="text-gray-500">Doar {requiredRole} poate acționa în această etapă.</p>
    }

    return (
        <div className="flex gap-4">
            <button
                onClick={() => performAction("APPROVE")}
                className="bg-green-600 text-white px-6 py-2 rounded"
            >
                Approve
            </button>
            <button
                onClick={() => performAction("REJECT")}
                className="bg-red-600 text-white px-6 py-2 rounded"
            >
                Reject
            </button>
        </div>
    )
}

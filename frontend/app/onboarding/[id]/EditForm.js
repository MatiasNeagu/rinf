"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function EditForm({ id, request }) {
    const router = useRouter()
    const [user, setUser] = useState(null)
    const [form, setForm] = useState({
        employee_name: request.employee_name,
        job_title: request.job_title,
        start_date: request.start_date,
        hardware_tier: request.hardware_tier,
    })

    useEffect(() => {
        const stored = localStorage.getItem("user")
        if (stored) setUser(JSON.parse(stored))
    }, [])

    if (!user || user.role !== "HR") return null
    if (request.status !== "NEEDS_REWORK") return null

    async function handleSubmit(e) {
        e.preventDefault()
        await fetch(`http://localhost:8000/onboarding/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "X-User-Id": user.id
            },
            body: JSON.stringify(form)
        })
        router.push(`/onboarding/${id}?t=${Date.now()}`)
    }

    return (
        <div className="mt-8 border-t pt-6">
            <h2 className="text-lg font-bold mb-4">Editează și resubmite</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-lg">
                <div>
                    <label className="block mb-1">Nume angajat</label>
                    <input
                        className="border w-full p-2 rounded"
                        value={form.employee_name}
                        onChange={(e) => setForm({ ...form, employee_name: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block mb-1">Rol</label>
                    <input
                        className="border w-full p-2 rounded"
                        value={form.job_title}
                        onChange={(e) => setForm({ ...form, job_title: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block mb-1">Data start</label>
                    <input
                        type="date"
                        className="border w-full p-2 rounded"
                        value={form.start_date}
                        onChange={(e) => setForm({ ...form, start_date: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block mb-1">Hardware</label>
                    <select
                        className="border w-full p-2 rounded"
                        value={form.hardware_tier}
                        onChange={(e) => setForm({ ...form, hardware_tier: e.target.value })}
                    >
                        <option value="STANDARD">Standard</option>
                        <option value="PREMIUM">Premium</option>
                    </select>
                </div>
                <button type="submit" className="bg-blue-600 text-white py-2 rounded">
                    Resubmite
                </button>
            </form>
        </div>
    )
}

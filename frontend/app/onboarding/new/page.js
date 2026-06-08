"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function NewOnboarding() {
    const router = useRouter()
    const [form, setForm] = useState({
        employee_name: "",
        job_title: "",
        start_date: "",
        hardware_tier: "STANDARD"
    })

    async function handleSubmit(e) {
        e.preventDefault()
        const user = JSON.parse(localStorage.getItem("user") || "{}")
        await fetch("http://localhost:8000/onboarding/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-User-Id": user.id
            },
            body: JSON.stringify(form)
        })
        router.push("/")
    }

    return (
        <main className="p-8 max-w-lg">
            <h1 className="text-2xl font-bold mb-6">Cerere nouă</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
                    Trimite
                </button>
            </form>
        </main>
    )
}

import { getRequests } from "@/lib/api"
import Link from "next/link"

export default async function Home() {
    let requests = []
    try {
        requests = await getRequests()
    } catch (e) {
        console.error("Eroare la fetch:", e)
    }

    return (
        <main className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Cereri de Onboarding</h1>
                <Link href="/onboarding/new" className="bg-blue-600 text-white px-4 py-2 rounded">
                    Cerere nouă
                </Link>
            </div>

            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="text-left p-3 border">Angajat</th>
                        <th className="text-left p-3 border">Rol</th>
                        <th className="text-left p-3 border">Data start</th>
                        <th className="text-left p-3 border">Hardware</th>
                        <th className="text-left p-3 border">Status</th>
                        <th className="text-left p-3 border">Acțiuni</th>
                    </tr>
                </thead>
                <tbody>
                    {requests.map((r) => (
                        <tr key={r.id} className="border-b">
                            <td className="p-3 border">{r.employee_name}</td>
                            <td className="p-3 border">{r.job_title}</td>
                            <td className="p-3 border">{r.start_date}</td>
                            <td className="p-3 border">{r.hardware_tier}</td>
                            <td className="p-3 border">{r.status}</td>
                            <td className="p-3 border">
                                <Link href={`/onboarding/${r.id}`} className="text-blue-600 underline">
                                    Vezi
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </main>
    )
}

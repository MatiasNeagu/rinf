import { getRequest } from "@/lib/api"
import ActionButtons from "./ActionButtons"
import EditForm from "./EditForm"

export default async function OnboardingDetail({ params }) {
    const { id } = await params
    const request = await getRequest(id)

    return (
        <main className="p-8 max-w-2xl">
            <h1 className="text-2xl font-bold mb-6">Cerere #{request.id}</h1>

            <div className="border rounded p-4 mb-6 flex flex-col gap-2">
                <p><strong>Angajat:</strong> {request.employee_name}</p>
                <p><strong>Rol:</strong> {request.job_title}</p>
                <p><strong>Data start:</strong> {request.start_date}</p>
                <p><strong>Hardware:</strong> {request.hardware_tier}</p>
                <p><strong>Status:</strong> {request.status}</p>
            </div>

            <ActionButtons id={id} status={request.status} />
            <EditForm id={id} request={request} />
        </main>
    )
}

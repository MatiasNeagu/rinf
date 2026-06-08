const API_URL = "http://localhost:8000"

export async function getRequests() {
    const response = await fetch(`${API_URL}/onboarding/`, { cache: "no-store" })
    return response.json()
}

export async function getRequest(id: string) {
    const response = await fetch(`${API_URL}/onboarding/${id}`, { cache: "no-store" })
    return response.json()
}


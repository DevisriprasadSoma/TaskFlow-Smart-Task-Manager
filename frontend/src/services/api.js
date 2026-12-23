const API_URL = "http://127.0.0.1:8000";
async function request(endpoint, options = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });
    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.detail || "Something went wrong");
    }
    if (response.status === 204) {
        return null;
    }
    return response.json();
}
export const taskAPI = {
    getAll: () => request("/tasks"),
    getOne: (id) => request(`/tasks/${id}`),
    create: (task) =>
        request("/tasks", {
            method: "POST",
            body: JSON.stringify(task),
        }),
    update: (id, task) =>
        request(`/tasks/${id}`, {
            method: "PUT",
            body: JSON.stringify(task),
        }),
    toggleComplete: (id) =>
        request(`/tasks/${id}/complete`, {
            method: "PATCH",
        }),
    delete: (id) =>
        request(`/tasks/${id}`, {
            method: "DELETE",
        }),
};

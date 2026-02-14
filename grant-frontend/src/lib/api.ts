import type { Application, DashboardStats, Grant, Organization } from "./types";

const API_BASE = '/api/v1';

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${url}`, options);
    if (!res.ok) {
        throw new Error(`API Error: ${res.statusText}`);
    }
    return res.json();
}

export const api = {
    getGrants: (params?: URLSearchParams) =>
        fetchJson<Grant[]>(`/grants?${params?.toString() || ''}`),

    getGrant: (id: string) =>
        fetchJson<Grant>(`/grants/${id}`),

    getApplications: () =>
        fetchJson<Application[]>('/applications'),

    createApplication: (data: Partial<Application>) =>
        fetchJson<Application>('/applications', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }),

    getOrganization: () =>
        fetchJson<Organization>('/organizations/default'),

    getDashboardStats: () =>
        fetchJson<DashboardStats>('/dashboard/stats')
};

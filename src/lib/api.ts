// shared backend api base url resolved from public environment variable
export const API_BASE_URL =
	process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

// refresh access token using stored refresh cookie when session expires
export const refreshAccessToken = async (): Promise<string | null> => {
	try {
		const res = await fetch(`${API_BASE_URL}/auth/refresh-token`, {
			method: "POST",
			credentials: "include",
			headers: { "Content-Type": "application/json" },
		});
		if (!res.ok) {
			return null;
		}
		const payload = await res.json();
		const nextToken = payload?.data?.accessToken || null;
		if (nextToken && typeof window !== "undefined") {
			localStorage.setItem("provash_agency_token", nextToken);
		}
		return nextToken;
	} catch {
		return null;
	}
};

// authenticated fetch wrapper with automatic token refresh retry
export const apiFetch = async (
	path: string,
	options: RequestInit = {},
): Promise<Response> => {
	const url = path.startsWith("http") ? path : `${API_BASE_URL}${path}`;
	const token =
		typeof window !== "undefined"
			? localStorage.getItem("provash_agency_token")
			: null;

	const headers = new Headers(options.headers || {});
	if (token && !headers.has("Authorization")) {
		headers.set("Authorization", `Bearer ${token}`);
	}

	const response = await fetch(url, {
		...options,
		headers,
		credentials: "include",
	});

	if (response.status !== 401 || path.includes("/auth/refresh-token")) {
		return response;
	}

	const refreshedToken = await refreshAccessToken();
	if (!refreshedToken) {
		return response;
	}

	headers.set("Authorization", `Bearer ${refreshedToken}`);
	return fetch(url, {
		...options,
		headers,
		credentials: "include",
	});
};

// shared backend api base url resolved from public environment variable
export const API_BASE_URL =
	process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

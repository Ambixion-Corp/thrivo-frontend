const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  // In a real implementation, we would fetch the session token from Supabase
  // e.g., const { data: { session } } = await supabase.auth.getSession();
  // const token = session?.access_token || 'mock-token';
  const token = "mock-token"; // Temporary for development without full Supabase setup

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || "API request failed");
  }

  return response.json();
}

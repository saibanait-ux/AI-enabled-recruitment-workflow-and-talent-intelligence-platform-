const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export async function api(path: string, token: string, options: RequestInit = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...options.headers
    },
    cache: 'no-store'
  });

  if (!response.ok) {
    throw new Error(await response.text() || 'API request failed');
  }

  return response.json();
}

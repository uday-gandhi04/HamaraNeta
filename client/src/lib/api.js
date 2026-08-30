const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path) {
  const response = await fetch(`${API_BASE_URL}${path}`);

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;

    try {
      const data = await response.json();
      message = data.message || message;
    } catch {
      // Keep the default message when the response is not JSON.
    }

    throw new Error(message);
  }

  return response.json();
}

export function getPoliticians(query = '') {
  const params = query ? `?q=${encodeURIComponent(query)}` : '';
  return request(`/politicians${params}`);
}

export function getPolitician(slug) {
  return request(`/politicians/${encodeURIComponent(slug)}`);
}

export function getConstituency(slug) {
  return request(`/constituencies/${encodeURIComponent(slug)}`);
}

export function getProjects(params = {}) {
  const search = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, value);
    }
  });

  const query = search.toString();
  return request(`/projects${query ? `?${query}` : ''}`);
}

export async function searchHamaraNeta(query) {
  const q = query.trim();

  if (!q) {
    return {
      politicians: [],
      constituencies: [],
    };
  }

  const [politicians, constituencies] =
    await Promise.all([
      getPoliticians(q),
      getConstituencies(q),
    ]);

  return {
    politicians,
    constituencies,
  };
}
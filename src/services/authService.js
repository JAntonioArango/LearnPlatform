const BASE_URL = "/api";

const getToken = () => localStorage.getItem("token");

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`,
});

const parseJSON = async (response) => {
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    throw new Error(
      `Server returned non-JSON response (status ${response.status}). Is the API server running?`,
    );
  }
  return response.json();
};

// ─── Register ────────────────────────────────────────────────────────────────
export const register = async (userData) => {
  const response = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  const data = await parseJSON(response);
  if (!response.ok) throw new Error(data.message);
  return data;
};

// ─── Login ───────────────────────────────────────────────────────────────────
export const login = async (credentials) => {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const data = await parseJSON(response);
  if (!response.ok) throw new Error(data.message);
  return data;
};

// ─── Change Password ─────────────────────────────────────────────────────────
export const changePassword = async (username, passwords) => {
  const response = await fetch(`${BASE_URL}/users/${username}/password`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(passwords),
  });

  const data = await parseJSON(response);
  if (!response.ok) throw new Error(data.message);
  return data;
};

// ─── Update Profile ──────────────────────────────────────────────────────────
export const updateProfile = async (username, profileData) => {
  const response = await fetch(`${BASE_URL}/users/${username}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(profileData),
  });

  const data = await parseJSON(response);
  if (!response.ok) throw new Error(data.message);
  return data;
};

// ─── Delete Account ───────────────────────────────────────────────────────────
export const deleteAccount = async (username) => {
  const response = await fetch(`${BASE_URL}/users/${username}`, {
    method: "DELETE",
    headers: authHeaders(),
  });

  const data = await parseJSON(response);
  if (!response.ok) throw new Error(data.message);
  return data;
};

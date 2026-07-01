const BASE = "/api";

function getToken() {
  return localStorage.getItem("campmate_token");
}

function headers(authenticated = false) {
  const h = { "Content-Type": "application/json" };
  if (authenticated) {
    const token = getToken();
    if (token) h["Authorization"] = `Bearer ${token}`;
  }
  return h;
}

async function request(url, options = {}) {
  const res = await fetch(`${BASE}${url}`, options);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || "Request failed");
  }
  return res.json();
}

// ─── Auth ───────────────────────────────────────────────────────────
export function login(email, password) {
  return request("/auth/login", {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ email, password }),
  });
}

export function register(name, email, password) {
  return request("/auth/register", {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ name, email, password }),
  });
}

// ─── Campsites ─────────────────────────────────────────────────────
export function fetchCampsites() {
  return request("/campsites");
}

export function fetchCampsiteById(id) {
  return request(`/campsites/${id}`);
}

export function fetchReviews(campsiteId) {
  return request(`/campsites/${campsiteId}/reviews`);
}

export function addReview(campsiteId, data) {
  return request(`/campsites/${campsiteId}/reviews`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(data),
  });
}

// ─── Trips ─────────────────────────────────────────────────────────
export function fetchTrips() {
  return request("/trips", { headers: headers(true) });
}

export function fetchTripById(id) {
  return request(`/trips/${id}`, { headers: headers(true) });
}

export function createTrip(data) {
  return request("/trips", {
    method: "POST",
    headers: headers(true),
    body: JSON.stringify(data),
  });
}

// ─── Community ─────────────────────────────────────────────────────
export function fetchPosts() {
  return request("/community/posts");
}

export function fetchFeaturedPost() {
  return request("/community/posts/featured");
}

export function fetchExplorers() {
  return request("/community/explorers");
}

export function likePost(postId) {
  return request(`/community/posts/${postId}/like`, {
    method: "POST",
    headers: headers(true),
  });
}

// ─── Checklists ────────────────────────────────────────────────────
export function fetchChecklistTemplates() {
  return request("/checklists/templates");
}

export function addChecklistItem(templateId, label) {
  return request(`/checklists/templates/${templateId}/items`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ label }),
  });
}

export function toggleChecklistItem(itemId, checked) {
  return request(`/checklists/items/${itemId}`, {
    method: "PATCH",
    headers: headers(),
    body: JSON.stringify({ checked }),
  });
}

export function deleteChecklistItem(itemId) {
  return request(`/checklists/items/${itemId}`, {
    method: "DELETE",
    headers: headers(),
  });
}

// ─── Profile ───────────────────────────────────────────────────────
export function fetchProfile() {
  return request("/profile", { headers: headers(true) });
}


import { apiRequest } from "./apiClient";

// Get users with search, filters and pagination
export async function getAdminUsers(
  {
    search = "",
    role = "",
    status = "",
    page = 1,
    limit = 10,
  } = {},
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const params = new URLSearchParams();

  params.set("page", page);
  params.set("limit", limit);

  if (search.trim()) params.set("search", search.trim());
  if (role) params.set("role", role);
  if (status) params.set("status", status);

  const { response, data } = await apiRequest(
    `/users/admin?${params.toString()}`,
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve users.",
    );
  }

  return data?.data || {
    users: [],
    pagination: {},
  };
}

// Get user statistics
export async function getAdminUserStats({
  accessToken,
  refreshSession,
} = {}) {
  const { response, data } = await apiRequest(
    "/users/admin/stats",
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve user statistics.",
    );
  }

  return data?.data || null;
}

// Update user details
export async function updateAdminUser(
  userId,
  userData,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/users/admin/${userId}`,
    {
      method: "PATCH",
      accessToken,
      refreshSession,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to update user.",
    );
  }

  return data?.data || null;
}

// Change user role
export async function updateAdminUserRole(
  userId,
  role,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/users/admin/${userId}/role`,
    {
      method: "PATCH",
      accessToken,
      refreshSession,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ role }),
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to update user role.",
    );
  }

  return data?.data || null;
}

// Change user account status
export async function updateAdminUserStatus(
  userId,
  status,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/users/admin/${userId}/status`,
    {
      method: "PATCH",
      accessToken,
      refreshSession,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to update user status.",
    );
  }

  return data?.data || null;
}

// Delete user
export async function deleteAdminUser(
  userId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/users/admin/${userId}`,
    {
      method: "DELETE",
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to delete user.",
    );
  }

  return true;
}

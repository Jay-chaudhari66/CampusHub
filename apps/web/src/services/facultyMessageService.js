
import { apiRequest } from "./apiClient";

// ========================================
// Faculty Message Services
// ========================================

// Get all messages created by logged-in faculty
export async function getFacultyMessages({
  accessToken,
  refreshSession,
} = {}) {
  const { response, data } = await apiRequest(
    "/messages",
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve messages.",
    );
  }

  return data?.data || [];
}

// Create and send a message to faculty's students
export async function createFacultyMessage(
  messageData,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    "/messages",
    {
      method: "POST",
      accessToken,
      refreshSession,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(messageData),
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to send message.",
    );
  }

  return data?.data || null;
}

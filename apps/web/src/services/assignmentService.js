
import { apiRequest } from "./apiClient";

// ========================================
// Faculty Assignment Services
// ========================================

// Get all assignments created by faculty
export async function getFacultyAssignments({
  accessToken,
  refreshSession,
} = {}) {
  const { response, data } = await apiRequest(
    "/assignments",
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve assignments.",
    );
  }

  return data?.data || [];
}

// Get assignments by course
export async function getAssignmentsByCourse(
  courseId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/assignments/course/${courseId}`,
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve course assignments.",
    );
  }

  return data?.data || [];
}

// Get single assignment
export async function getAssignmentById(
  assignmentId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/assignments/${assignmentId}`,
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve assignment details.",
    );
  }

  return data?.data || null;
}

// Create assignment
export async function createAssignment(
  assignmentData,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    "/assignments",
    {
      method: "POST",
      accessToken,
      refreshSession,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(assignmentData),
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to create assignment.",
    );
  }

  return data?.data || null;
}

// Update assignment
export async function updateAssignment(
  assignmentId,
  assignmentData,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/assignments/${assignmentId}`,
    {
      method: "PATCH",
      accessToken,
      refreshSession,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(assignmentData),
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to update assignment.",
    );
  }

  return data?.data || null;
}

// Delete assignment
export async function deleteAssignment(
  assignmentId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/assignments/${assignmentId}`,
    {
      method: "DELETE",
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to delete assignment.",
    );
  }

  return true;
}

// ========================================
// Student Assignment Services
// ========================================

// Get published assignments for logged-in student
export async function getMyAssignments({
  accessToken,
  refreshSession,
} = {}) {
  const { response, data } = await apiRequest(
    "/assignments/student/my-assignments",
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve your assignments.",
    );
  }

  return data?.data || [];
}

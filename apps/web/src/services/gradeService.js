import { apiRequest } from "./apiClient";

export async function getCourseStudents(
  courseId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const {
    response,
    data,
  } = await apiRequest(
    `/grades/course/${courseId}/students`,
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message ||
        "Unable to retrieve course students.",
    );
  }

  return data?.data || [];
}

export async function getMyGrades({
  accessToken,
  refreshSession,
} = {}) {
  const {
    response,
    data,
  } = await apiRequest(
    "/grades/my-grades",
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message ||
        "Unable to retrieve your results.",
    );
  }

  return data?.data || [];
}

export async function createGrade(
  gradeData,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const {
    response,
    data,
  } = await apiRequest(
    "/grades",
    {
      method: "POST",
      accessToken,
      refreshSession,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(gradeData),
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message ||
        "Unable to create the grade.",
    );
  }

  return data?.data || null;
}

export async function updateGrade(
  gradeId,
  gradeData,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const {
    response,
    data,
  } = await apiRequest(
    `/grades/${gradeId}`,
    {
      method: "PATCH",
      accessToken,
      refreshSession,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(gradeData),
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message ||
        "Unable to update the grade.",
    );
  }

  return data?.data || null;
}

export async function deleteGrade(
  gradeId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const {
    response,
    data,
  } = await apiRequest(
    `/grades/${gradeId}`,
    {
      method: "DELETE",
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message ||
        "Unable to delete the grade.",
    );
  }

  return true;
}
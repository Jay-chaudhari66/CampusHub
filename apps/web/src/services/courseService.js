
import { apiRequest } from "./apiClient";

export async function getMyCourses({
  accessToken,
  refreshSession,
} = {}) {
  const { response, data } = await apiRequest(
    "/courses/my-courses",
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve your courses.",
    );
  }

  return data?.data || [];
}

export async function getFacultyCourses({
  accessToken,
  refreshSession,
} = {}) {
  const { response, data } = await apiRequest(
    "/courses/faculty-courses",
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve your faculty courses.",
    );
  }

  return data?.data || [];
}

export async function getFacultyStudents({
  accessToken,
  refreshSession,
} = {}) {
  const { response, data } = await apiRequest(
    "/users/faculty-students",
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve your students.",
    );
  }

  return data?.data || [];
}

export async function getFacultyStudentDetails(
  studentId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/users/faculty-students/${studentId}`,
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve student details.",
    );
  }

  return data?.data || null;
}

export async function getCourses({
  accessToken,
  refreshSession,
} = {}) {
  const { response, data } = await apiRequest(
    "/courses",
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve courses.",
    );
  }

  return data?.data || [];
}

export async function getCourseById(
  courseId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/courses/${courseId}`,
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to retrieve the course.",
    );
  }

  return data?.data || null;
}

export async function createCourse(
  courseData,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    "/courses",
    {
      method: "POST",
      accessToken,
      refreshSession,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(courseData),
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to create the course.",
    );
  }

  return data?.data || null;
}

export async function updateCourse(
  courseId,
  courseData,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/courses/${courseId}`,
    {
      method: "PATCH",
      accessToken,
      refreshSession,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(courseData),
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to update the course.",
    );
  }

  return data?.data || null;
}

export async function deleteCourse(
  courseId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/courses/${courseId}`,
    {
      method: "DELETE",
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message || "Unable to delete the course.",
    );
  }

  return true;
}

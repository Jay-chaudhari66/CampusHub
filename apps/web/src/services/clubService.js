import { apiRequest } from "./apiClient";

export async function getClubs({
  accessToken,
  refreshSession,
} = {}) {
  const {
    response,
    data,
  } = await apiRequest(
    "/clubs",
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message ||
        "Unable to retrieve clubs.",
    );
  }

  return data?.data || [];
}

export async function getMyClubs({
  accessToken,
  refreshSession,
} = {}) {
  const {
    response,
    data,
  } = await apiRequest(
    "/clubs/my-clubs",
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message ||
        "Unable to retrieve your clubs.",
    );
  }

  return data?.data || [];
}

export async function getClubById(
  clubId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const {
    response,
    data,
  } = await apiRequest(
    `/clubs/${clubId}`,
    {
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message ||
        "Unable to retrieve the club.",
    );
  }

  return data?.data || null;
}

export async function joinClub(
  clubId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const {
    response,
    data,
  } = await apiRequest(
    `/clubs/${clubId}/join`,
    {
      method: "POST",
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message ||
        "Unable to join the club.",
    );
  }

  return data?.data || null;
}

export async function leaveClub(
  clubId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const {
    response,
    data,
  } = await apiRequest(
    `/clubs/${clubId}/leave`,
    {
      method: "POST",
      accessToken,
      refreshSession,
    },
  );

  if (!response.ok) {
    throw new Error(
      data?.message ||
        "Unable to leave the club.",
    );
  }

  return data?.data || null;
}
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  'http://localhost:5000/api/v1'

async function parseResponse(response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}

export async function apiRequest(
  endpoint,
  options = {},
) {
  const {
    accessToken,
    refreshSession,
    retry = true,
    headers = {},
    ...requestOptions
  } = options

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...requestOptions,
      headers: {
        ...headers,
        ...(accessToken
          ? {
              Authorization: `Bearer ${accessToken}`,
            }
          : {}),
      },
    },
  )

  let data = await parseResponse(response)

  if (
    response.status === 401 &&
    retry &&
    refreshSession
  ) {
    try {
      const newAccessToken =
        await refreshSession()

      const retryResponse = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
          ...requestOptions,
          headers: {
            ...headers,
            Authorization: `Bearer ${newAccessToken}`,
          },
        },
      )

      data = await parseResponse(
        retryResponse,
      )

      return {
        response: retryResponse,
        data,
      }
    } catch (refreshError) {
      throw new Error(
        refreshError?.message ||
          'Your session has expired. Please log in again.',
      )
    }
  }

  return {
    response,
    data,
  }
}
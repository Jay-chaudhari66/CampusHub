import { apiRequest } from './apiClient'

export async function getClassmates({
  accessToken,
  refreshSession,
} = {}) {
  const {
    response,
    data,
  } = await apiRequest(
    '/classmates',
    {
      accessToken,
      refreshSession,
    },
  )

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to retrieve classmates.',
    )
  }

  return data?.data || []
}
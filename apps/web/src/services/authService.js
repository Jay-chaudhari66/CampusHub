const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  'http://localhost:5000/api/v1'

export async function loginUser(credentials) {
  const response = await fetch(
    `${API_BASE_URL}/auth/login`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    },
  )

  let data

  try {
    data = await response.json()
  } catch {
    throw new Error(
      'Invalid response received from server.',
    )
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to sign in. Please check your credentials.',
    )
  }

  return data
}

export async function registerUser(userData) {
  const response = await fetch(
    `${API_BASE_URL}/auth/register`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    },
  )

  let data

  try {
    data = await response.json()
  } catch {
    throw new Error(
      'Invalid response received from server.',
    )
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to create your account. Please try again.',
    )
  }

  return data
}

export async function getCurrentUser(
  accessToken,
) {
  const response = await fetch(
    `${API_BASE_URL}/users/me`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  )

  let data

  try {
    data = await response.json()
  } catch {
    throw new Error(
      'Invalid response received from server.',
    )
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to retrieve your account information.',
    )
  }

  return data
}

export async function updateCurrentUser(
  accessToken,
  userData,
) {
  const response = await fetch(
    `${API_BASE_URL}/users/me`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(userData),
    },
  )

  let data

  try {
    data = await response.json()
  } catch {
    throw new Error(
      'Invalid response received from server.',
    )
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to update your profile. Please try again.',
    )
  }

  return data
}

export async function refreshAccessToken(
  refreshToken,
) {
  const response = await fetch(
    `${API_BASE_URL}/auth/refresh`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        refreshToken,
      }),
    },
  )

  let data

  try {
    data = await response.json()
  } catch {
    throw new Error(
      'Invalid response received from server.',
    )
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to refresh your access token.',
    )
  }

  const accessToken =
    data?.data?.accessToken

  if (!accessToken) {
    throw new Error(
      'Refresh succeeded, but no access token was returned.',
    )
  }

  return accessToken
}

export async function verifyEmail(token) {
  const response = await fetch(
    `${API_BASE_URL}/auth/verify-email/${token}`,
    {
      method: 'GET',
    },
  )

  let data

  try {
    data = await response.json()
  } catch {
    throw new Error(
      'Invalid response received from server.',
    )
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to verify your email address.',
    )
  }

  return data
}

export async function changePassword(
  accessToken,
  passwordData,
) {
  const response = await fetch(
    `${API_BASE_URL}/auth/change-password`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(passwordData),
    },
  )

  let data

  try {
    data = await response.json()
  } catch {
    throw new Error(
      'Invalid response received from server.',
    )
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to change your password.',
    )
  }

  return data
}
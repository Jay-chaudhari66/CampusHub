const ACCESS_TOKEN_KEY = 'campushub_access_token'
const REFRESH_TOKEN_KEY = 'campushub_refresh_token'
const USER_KEY = 'campushub_user'

export function saveAuthSession({
  accessToken,
  refreshToken,
  user,
}) {
  if (accessToken) {
    localStorage.setItem(
      ACCESS_TOKEN_KEY,
      accessToken,
    )
  }

  if (refreshToken) {
    localStorage.setItem(
      REFRESH_TOKEN_KEY,
      refreshToken,
    )
  }

  if (user) {
    localStorage.setItem(
      USER_KEY,
      JSON.stringify(user),
    )
  }
}

export function updateAccessToken(accessToken) {
  if (!accessToken) {
    return
  }

  localStorage.setItem(
    ACCESS_TOKEN_KEY,
    accessToken,
  )
}

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY)
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY)
}

export function getStoredUser() {
  const user = localStorage.getItem(USER_KEY)

  if (!user) {
    return null
  }

  try {
    return JSON.parse(user)
  } catch {
    return null
  }
}

export function clearAuthSession() {
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function isAuthenticated() {
  return Boolean(getAccessToken())
}
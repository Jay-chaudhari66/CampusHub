const API_URL =
  import.meta.env.VITE_API_URL ||
  'http://localhost:5000/api/v1'

export async function getAcademics() {
  const response = await fetch(
    `${API_URL}/academics`,
  )

  const result =
    await response.json()

  if (!response.ok) {
    throw new Error(
      result?.message ||
        'Unable to load academic data.',
    )
  }

  return result?.data || []
}

export async function getAcademicsByUniversity(
  university,
) {
  const response = await fetch(
    `${API_URL}/academics/university/${encodeURIComponent(
      university,
    )}`,
  )

  const result =
    await response.json()

  if (!response.ok) {
    throw new Error(
      result?.message ||
        'Unable to load colleges.',
    )
  }

  return result?.data || []
}

export async function getAcademicsByCollege(
  college,
) {
  const response = await fetch(
    `${API_URL}/academics/college/${encodeURIComponent(
      college,
    )}`,
  )

  const result =
    await response.json()

  if (!response.ok) {
    throw new Error(
      result?.message ||
        'Unable to load departments.',
    )
  }

  return result?.data || []
}

export async function getAcademicsByDepartment(
  department,
) {
  const response = await fetch(
    `${API_URL}/academics/department/${encodeURIComponent(
      department,
    )}`,
  )

  const result =
    await response.json()

  if (!response.ok) {
    throw new Error(
      result?.message ||
        'Unable to load degree programs.',
    )
  }

  return result?.data || []
}

export async function getAcademicById(
  id,
) {
  const response = await fetch(
    `${API_URL}/academics/${id}`,
  )

  const result =
    await response.json()

  if (!response.ok) {
    throw new Error(
      result?.message ||
        'Unable to load academic record.',
    )
  }

  return result?.data || null
}
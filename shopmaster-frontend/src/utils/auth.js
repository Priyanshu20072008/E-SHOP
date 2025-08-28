import jwtDecode from 'jwt-decode'

export function getUser() {
  try {
    const token = localStorage.getItem('token')
    if (!token) return null
    const data = jwtDecode(token)
    return data
  } catch (e) { return null }
}

export function logout() {
  localStorage.removeItem('token')
  window.location.reload()
}
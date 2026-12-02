// Remembers who is signed in for this browser tab (cleared when the tab closes)
const KEY = 'triagehis.user'

export const getUser = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY))
  } catch {
    return null
  }
}

export const saveUser = (user) => sessionStorage.setItem(KEY, JSON.stringify(user))

export const clearUser = () => sessionStorage.removeItem(KEY)

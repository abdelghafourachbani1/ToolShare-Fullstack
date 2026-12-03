const STORAGE_KEY = 'toolshare.token'

export const getToken = () => sessionStorage.getItem(STORAGE_KEY)

export const setToken = (token) => sessionStorage.setItem(STORAGE_KEY, token)

export const clearToken = () => sessionStorage.removeItem(STORAGE_KEY)

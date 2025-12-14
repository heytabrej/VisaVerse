const STORAGE_PREFIX = 'docflow_'

// Type-safe localStorage wrapper
export const storage = {
    get: <T>(key: string, defaultValue: T): T => {
        try {
            const item = localStorage.getItem(`${STORAGE_PREFIX}${key}`)
            return item ? JSON.parse(item) : defaultValue
        } catch (error) {
            console.error(`Error reading ${key} from localStorage:`, error)
            return defaultValue
        }
    },

    set: <T>(key: string, value: T): void => {
        try {
            localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value))
        } catch (error) {
            console.error(`Error writing ${key} to localStorage:`, error)
        }
    },

    remove: (key: string): void => {
        try {
            localStorage.removeItem(`${STORAGE_PREFIX}${key}`)
        } catch (error) {
            console.error(`Error removing ${key} from localStorage:`, error)
        }
    },

    clear: (): void => {
        try {
            Object.keys(localStorage)
                .filter(key => key.startsWith(STORAGE_PREFIX))
                .forEach(key => localStorage.removeItem(key))
        } catch (error) {
            console.error('Error clearing localStorage:', error)
        }
    },
}

// Session storage for temporary data
export const sessionStore = {
    get: <T>(key: string, defaultValue: T): T => {
        try {
            const item = sessionStorage.getItem(`${STORAGE_PREFIX}${key}`)
            return item ? JSON.parse(item) : defaultValue
        } catch (error) {
            console.error(`Error reading ${key} from sessionStorage:`, error)
            return defaultValue
        }
    },

    set: <T>(key: string, value: T): void => {
        try {
            sessionStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value))
        } catch (error) {
            console.error(`Error writing ${key} to sessionStorage:`, error)
        }
    },

    remove: (key: string): void => {
        try {
            sessionStorage.removeItem(`${STORAGE_PREFIX}${key}`)
        } catch (error) {
            console.error(`Error removing ${key} from sessionStorage:`, error)
        }
    },
}

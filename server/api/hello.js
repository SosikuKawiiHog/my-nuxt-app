// Этот код выполняется строго на сервере
export default defineEventHandler(() => {
    return {
        message: 'Привет! Эти данные прилетели с твоего собственного сервера Nuxt!',
        serverTime: new Date().toLocaleTimeString()
    }
})
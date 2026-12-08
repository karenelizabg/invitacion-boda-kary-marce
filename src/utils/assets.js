// Resuelve archivos de /public respetando el `base` de Vite.
const resolve = (folder, file) => (file ? `${import.meta.env.BASE_URL}${folder}/${file}` : '')

export const img = (file) => resolve('images', file)
export const audio = (file) => resolve('audio', file)

import { useRuntimeConfig } from 'nuxt/app'
type responseType = {
    price: number
    minDays: number
    tariffId: number
}[]
export default async function (cityCode: number) {
    if (cityCode) {
        const payload = {
            type: 'calc',
            cityCode
        }
        const config = useRuntimeConfig()
        try {
            const response = await fetch(
                `${config.public.BACKEND_BASE_ADDRESS}cdek.php`,
                {
                    method: 'POST',
                    body: JSON.stringify(payload)
                }
            )
            if (response.ok) {
                const res: responseType = await response.json()
                return res
            }
        } catch (err) {
            console.log(err)
        }
        return null
    }
}

import { useRuntimeConfig } from 'nuxt/app'
interface payloadType {
    orderId: string | null
    amount: number
    items: {
        name: string
        quantity: number
        price: number
    }[]
}
export default async function (payload: payloadType) {
    if (payload.orderId) {
        const config = useRuntimeConfig()
        try {
            const response = await fetch(
                `${config.public.BACKEND_BASE_ADDRESS}dolyame.php`,
                {
                    method: 'POST',
                    body: JSON.stringify(payload)
                }
            )
            if (response.ok) {
                return 'success'
            }
            return null
        } catch (err) {
            console.log(err)
            return err
        }
    }
}

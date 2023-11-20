import { useRuntimeConfig } from 'nuxt/app'
import type deliveryPointsListType from '@/types/deliveryPoints'
export default async function (cityCode: number) {
    const config = useRuntimeConfig()

    if (cityCode) {
        const payload = {
            type: 'pvz-list',
            cityCode
        }
        const response = await fetch(
            `${config.public.BACKEND_BASE_ADDRESS}cdek.php`,
            {
                method: 'POST',
                body: JSON.stringify(payload)
            }
        )
        if (response.ok) {
            try {
                const res: deliveryPointsListType = await response.json()
                return res
            } catch (err) {
                console.log(err)
            }
        }
        return null
    }
}

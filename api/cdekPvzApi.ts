import type deliveryPointsListType from '@/types/deliveryPoints'
export default async function (cityCode: number) {
    if (cityCode) {
        const payload = {
            type: 'pvz-list',
            cityCode
        }
        const response = await fetch('http://localhost/slava-larionov-cdek/', {
            method: 'POST',
            body: JSON.stringify(payload)
        })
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

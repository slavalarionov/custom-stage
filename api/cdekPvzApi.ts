type responseType = {
    address: string
    addressComment: string
    city: string
    cityCode: number
    code: string
    name: string
}[]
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
            const res: responseType = await response.json()
            return res
        }
        return null
    }
}

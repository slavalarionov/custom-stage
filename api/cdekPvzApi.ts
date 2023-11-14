type responseType = {
    cityCode: number
    cityName: string
    cityUuid: string
    country: string
    countryCode: string
    kladr: string
    latitude: number
    longitude: number
    region: string
    subRegion: string
    regionCode: number
}[]
export default async function (code: number) {
    if (code) {
        const payload = {
            type: 'pvz-list',
            cityCode: code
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

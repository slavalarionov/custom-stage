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
export default async function (cityName: string) {
    if (cityName) {
        const payload = {
            type: 'cities-list',
            name: cityName
        }
        const response = await fetch('http://localhost/slava-larionov-cdek/', {
            method: 'POST',
            body: JSON.stringify(payload)
        })
        if (response.ok) {
            try {
                const res: responseType = await response.json()
                return res
            } catch (err) {
                console.log(err)
            }
        }
        return null
    }
}

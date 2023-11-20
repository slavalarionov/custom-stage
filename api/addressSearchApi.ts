import type addressListType from 'types/address'
type responseType = addressListType

export default async function (query: string, cityName: string = '') {
    const url = 'http://localhost/slava-larionov-cdek/address.php'
    const options = {
        method: 'POST',
        body: JSON.stringify({
            type: 'street',
            query,
            cityName: cityName.toLowerCase()
        })
    }

    const response = await fetch(url, options)
    if (response.ok) {
        try {
            const res: responseType = await response.json()
            console.log(res)
            return res
        } catch (err) {
            console.log(err)
        }
    }
}

import type addressListType from 'types/address'
type responseType = addressListType

export default async function (id: string, query: string) {
    const url = 'http://localhost/slava-larionov-cdek/address.php'
    const options = {
        method: 'POST',
        body: JSON.stringify({
            type: 'building',
            streetFiasId: id,
            query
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

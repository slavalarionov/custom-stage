import cloneDeep from 'lodash/fp/cloneDeep.js'
import promoCodeQuery from '@/apollo/query/promoCode.gql'
import promoCodeType from '@/types/promoCode'
interface response {
    promo: promoCodeType
}
let result: {
    promoCode: promoCodeType
} | null = null
export default async function (code: string) {
    const promise: Promise<{
        promoCode: promoCodeType
    }> = new Promise((resolve, reject) => {
        const variables = {
            eq: code
        }
        const { onResult, onError } = useQuery<response>(
            promoCodeQuery,
            variables
        )
        onError((error) => {
            console.log(error)
        })
        onResult((e) => {
            const result = cloneDeep(e.data)
            console.log(result)
            if (result) {
                // const promoCode = result.delivery
                // resolve({ promoCode })
            } else {
                reject(new Error('some-error'))
            }
        })
    })
    await promise.then((data) => {
        result = data
    })
    return result
}

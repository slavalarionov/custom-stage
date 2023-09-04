import additionalOptionType from '@/types/additionalOption'
interface response {
    data: {
        additionalOption: additionalOptionType
    }
}
export default async function additionalOptionApi() {
    const graphql = useStrapiGraphQL()
    try {
        const response: response = await graphql(`
        query {
            additionalOption {
                data {
                  attributes {
                    title
                    description
                  }
                }
            }
        }    
        `)
        const additionalOption = response.data.additionalOption
        return additionalOption
    }
    catch (err) {

    }
}
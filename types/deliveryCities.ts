type deliveryCitiesListItemType = {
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
    selected?: boolean
}
type deliveryCitiesListType = deliveryCitiesListItemType[]

export type { deliveryCitiesListType as default, deliveryCitiesListItemType }

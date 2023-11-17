type deliveryPointsListItemType = {
    address: string
    addressComment: string
    city: string
    cityCode: number
    code: string
    name: string
}
type deliveryPointsListType = deliveryPointsListItemType[]

export type { deliveryPointsListType as default, deliveryPointsListItemType }

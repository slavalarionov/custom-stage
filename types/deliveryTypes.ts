type deliveryListItemType = {
    deliveryType: string
    deliveryTime?: string
    deliveryPrice?: number
    priceFixed?: boolean
    value: string
}
type deliveryListType = deliveryListItemType[]

export type { deliveryListType as default, deliveryListItemType }

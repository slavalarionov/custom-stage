type designParamColor = {
    title: string | ''
    name: string | ''
}
type configuratorSteps = {
    model: {
        id: number
        title: string
        queryParam: string
        isChoosen: boolean
        color: {
            name: string
            code: string
        }
        modelName: string | null
        modelSize: string | null
    }
    strap: {
        id: number
        title: string
        queryParam: string
        isChoosen: boolean
        strapName: string | null
        strapPrice: number | null
    }
    strapDesign: {
        id: number
        title: string
        queryParam: string
        isChoosen: boolean | null
        leatherColor: designParamColor
        stitchingColor: designParamColor
        edgeColor: designParamColor
        buckleColor: designParamColor
        adapterColor: designParamColor
        price: number | null
        buckleButterflyChoosen: boolean
    }
    final: {
        id: number
        title: string
        queryParam: string
        isChoosen: boolean | null
        additionalOptionsPrice: number | null
        needInitials: boolean
        needPresentBox: boolean
        needPostcard: boolean
        initialsText: string | null
        postCardText: string | null
        promo: {
            code: string
            used: boolean
            discountValue: number
            discountValueFull: string
        }
        email: string
    }
}
export type { configuratorSteps as default }

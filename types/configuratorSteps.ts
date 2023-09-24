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
        leatherColor: string | null
        stitchingColor: string | null
        edgeColor: string | null
        buckleColor: string | null
        adapterColor: string | null
        price: number | null
    },
    caption: {
        id: number
        title: string
        queryParam: string
        captionText: string | null
        isChoosen: boolean | null
        additionalOptionsPrice: number | null
    }
}
export type {
    configuratorSteps as default
}
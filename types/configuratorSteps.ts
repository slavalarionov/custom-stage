type configuratorSteps = {
    model: {
        id: number
        title: string
        queryParam: string
        isChoosen: boolean
        modelName: string | null
        modelSize: string | null
        modelPrice: number | null
    }
    strap: {
        id: number
        title: string
        queryParam: string
        isChoosen: boolean
        strapName: string | null
        strapPrice: number | null
    }
    strapOptions: {
        id: number
        title: string
        queryParam: string
        isChoosen: boolean | null
        leatherColor: string | null
        stitchingColor: string | null
        borderColor: string | null
        buckleColor: string | null
        apterColor: string | null
        price: number | null
    },
    caption: {
        id: number
        title: string
        queryParam: string
        captionText: string | null
        isChoosen: boolean | null
        price: number | null
    }
}
export type {
    configuratorSteps as default
}
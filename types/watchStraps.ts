type watchStraps = {
    choosen: boolean
    main_image: {
        data: {
            attributes: {
                url: string
            }
        },
    }
    strap_name: string
    strap_title: string
    strap_description: string
    price: string
}[]
export type {
    watchStraps as default
}
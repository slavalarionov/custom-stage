import watchStrapsType from './watchStraps'
import watchModelSizes from './watchModelSizes'
import frameColors from './frameColors'
import watchAngles from './watchAngles'
type additionalOptionsType = {
    option_name: string
    option_title: string
    option_price: number
    choosen: boolean
}[]
type singleWatchModelType = {
    model_name: string;
    watch_model_name: string;
    watch_model_manufacturer: string;
    main_image: {
        data: {
            attributes: {
                url: string
            }
        }
    }
    watch_sizes: watchModelSizes
    watch_straps: watchStrapsType
    frame_colors: frameColors
    watch_angles: watchAngles
    additional_options: additionalOptionsType
    choosen: boolean
}
type watchModels = singleWatchModelType[]
export type {
    watchModels as default,
    singleWatchModelType,
    additionalOptionsType
}
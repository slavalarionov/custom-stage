import watchStrapsType from './watchStraps'
import watchModelSizes from './watchModelSizes'
import frameColors from './frameColors'
type watchModels = {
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
    choosen: boolean
}
export type {
    watchModels as default
}
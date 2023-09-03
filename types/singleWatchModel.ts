import watchStrapsType from './watchStraps'
import watchModelSizes from './watchModelSizes'
import frameColors from './frameColors'
import watchAngles from './watchAngles'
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
    watch_angles: watchAngles
    choosen: boolean
}
export type {
    watchModels as default
}
import watchStrapsType from '@/types/watchStraps'
import watchModelSizesType from 'types/watchModelSizes';
import frameColorsType from 'types/frameColors';
interface watchModels {
  data: {
    attributes: {
      watch_model: {
        model_name: string,
        watch_model_name: string;
        watch_model_manufacturer: string;
        main_image: {
          data: {
            attributes: {
              url: string
            }
          }
        }
        watch_sizes: watchModelSizesType
        frame_colors: frameColorsType
        watch_straps: watchStrapsType
        choosen: boolean
      }
    }
  }[]
}
interface response {
  data: {
    watchModels: watchModels
  }
}
export default async function watchModelsApi() {
  const graphql = useStrapiGraphQL()
  try {
    const response: response = await graphql(`
    query {
      watchModels {
        data {
          attributes {
            watch_model {
              model_name
              watch_model_name
              watch_model_manufacturer
              main_image {
                data {
                  attributes {
                    url
                  }
                }
              }
              watch_sizes {
                watch_size
                price
              }
              watch_straps {
                strap_name
                strap_title
                strap_description
                price
                main_image {
                  data {
                    attributes {
                      url
                    }
                  }
                }
              }
              frame_colors {
                color_name
                color_code
              }
            }
          }
        }
      }
    }    
    `)
    const watchModels = response.data.watchModels.data.map(item => {
      return item.attributes.watch_model
    })
    watchModels.forEach(item => {
      item.watch_sizes.forEach(size => {
        size.choosen = false
      })
      item.frame_colors.forEach(color=>{
        color.choosen = false
      })
      item.watch_straps.forEach(strap=>{
        strap.choosen = false
      })
      item.choosen = false
    })
    return watchModels
  } catch (error) {
    console.log(error)
  }
}
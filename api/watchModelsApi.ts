import watchStrapsType from '@/types/watchStraps'
import watchModelSizesType from 'types/watchModelSizes';
import frameColorsType from 'types/frameColors';
import watchAngles from 'types/watchAngles';
import { additionalOptionsType } from '@/types/watchModels'
import additionalOptionType from '@/types/additionalOption'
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
        watch_angles: watchAngles
        additional_options: additionalOptionsType
        choosen: boolean
      }
    }
  }[]
}
interface response {
  data: {
    watchModels: watchModels
    additionalOption: additionalOptionType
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
              }
              watch_straps {
                data {
                  attributes {
                    watch_strap {
                      strap_name
                      strap_title
                      strap_description
                      strap_full_description
                      price
                      main_image {
                        data {
                          attributes {
                            url
                          }
                        }
                      }
                      leather_colors(
                        pagination: { limit: 100 }
                      ) {
                        color_name
                        color_title
                        color_code
                        view_1 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                        view_2 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                        view_3 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                      }
                      stitching_colors(
                        pagination: { limit: 100 }
                      ) {
                        color_name
                        color_title
                        color_code
                        view_1 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                        view_2 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                        view_3 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                      }
                      edge_colors(
                        pagination: { limit: 100 }
                      ) {
                        color_name
                        color_title
                        color_code
                        view_1 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                        view_2 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                        view_3 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                      }
                      buckle_colors(
                        pagination: { limit: 100 }
                      ) {
                        color_name
                        color_title
                        color_code
                        view_1 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                        view_2 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                        view_3 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                      }
                      adapter_colors(
                        pagination: { limit: 100 }
                      ) {
                        color_name
                        color_title
                        color_code
                        view_1 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                        view_2 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                        view_3 {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                        preview {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                      }
                      strap_params {
                        param_name
                        param_title
                        param_price
                      }
                      view_1 {
                        main_image {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                      }
                      view_2 {
                        main_image {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                      }
                      view_3 {
                        main_image {
                          data {
                            attributes {
                              url
                            }
                          }
                        }
                      }
                      final_view {
                        data {
                          attributes {
                            url
                          }
                        }
                      }
                    }
                  }
                }
              }
              frame_colors {
                color_name
                color_code
              }
              additional_options {
                option_name
                option_title
                option_price
                choosen
              }
            }
          }
        }
      }
      additionalOption {
        data {
          attributes {
            title
            description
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
      item.frame_colors.forEach(color => {
        color.choosen = false
      })
      item.watch_straps.data.forEach(strap => {
        strap.choosen = false
        strap.attributes.watch_strap.leather_colors.forEach(color => {
          color.choosen = false
        })
        strap.attributes.watch_strap.stitching_colors.forEach(color => {
          color.choosen = false
        })
        strap.attributes.watch_strap.edge_colors.forEach(color => {
          color.choosen = false
        })
        strap.attributes.watch_strap.buckle_colors.forEach(color => {
          color.choosen = false
        })
        strap.attributes.watch_strap.adapter_colors.forEach(color => {
          color.choosen = false
        })
        strap.attributes.watch_strap.strap_params.forEach(param => {
          param.choosen = false
        })
      })
      item.choosen = false
    })
    const additionalOption = response.data.additionalOption
    return { watchModels, additionalOption }
  } catch (error) {
    console.log(error)
  }
}
import watchModelsApi from '@/api/watchModelsApi'
import watchModelsType from 'types/watchModels'
import singleWatchModelType from 'types/singleWatchModel'
import watchModelSizesType from 'types/watchModelSizes'
import frameColorsType from 'types/frameColors'
import configuratorSteps from 'types/configuratorSteps'
import frameColors from 'types/frameColors'
interface state {
    watchModels: watchModelsType | null
    currentStepNum: number
    stepsAmount: number
    steps: configuratorSteps
    stepsGap: number
}
export const useConfiguratorStore = defineStore('configuratorStore', {
    state(): state {
        return {
            watchModels: null,
            currentStepNum: 1,
            stepsAmount: 4,
            stepsGap: 40,
            steps: {
                model: {
                    id: 1,
                    title: 'Ваша модель часов',
                    queryParam: 'model',
                    isChoosen: false,
                    modelName: null,
                    modelSize: null,
                    modelPrice: null
                },
                strap: {
                    id: 2,
                    title: 'Выберите модель ремешка',
                    queryParam: 'strap',
                    isChoosen: false,
                    strapName: null,
                    strapPrice: null
                },
                strapOptions: {
                    id: 3,
                    title: 'Создайте уникальный дизайн',
                    queryParam: 'design',
                    isChoosen: null,
                    leatherColor: null,
                    stitchingColor: null,
                    borderColor: null,
                    buckleColor: null,
                    apterColor: null,
                    price: null
                },
                caption: {
                    id: 4,
                    title: 'Добавьте надпись на ремешок',
                    queryParam: 'caption',
                    isChoosen: null,
                    price: null,
                    captionText: null
                }
            }
        }
    },
    actions: {
        async getWatchModels(): Promise<void> {
            const data = await watchModelsApi()
            this.watchModels = data ? data : []
        },
        chooseWatchModel(modelId: number, sizeId: number = 0): void {
            if (this.watchModels) {
                this.watchModels.forEach((item, id) => {
                    item.watch_sizes.forEach(sizeItem => {
                        sizeItem.choosen = false
                    })
                    if (id === modelId) {
                        item.choosen = true
                        item.watch_sizes[sizeId].choosen = true
                        this.steps.model.modelName = item.model_name
                    }
                    else {
                        item.choosen = false
                    }
                })
                this.steps.strap.isChoosen = this.selectedWatchModel?.watch_straps.find(strap=>strap.choosen)?true:false
            }
        },
        updateSelectedModel(option: string): void {
            if (this.watchModels) {
                for (let item of this.watchModels) {
                    item.watch_sizes.forEach(sizeItem => {
                        sizeItem.choosen = false
                    })
                    if (item.watch_model_name === option) {
                        item.choosen = true
                        item.watch_sizes[0].choosen = true
                    }
                    else {
                        item.choosen = false
                    }
                }
                this.chooseFrameColor()
                this.steps.strap.isChoosen = this.selectedWatchModel?.watch_straps.find(strap=>strap.choosen)?true:false
            }
        },
        updateWatchModelSize(option: string): void {
            if (this.selectedWatchModelAllSizes) {
                for (let item of this.selectedWatchModelAllSizes) {
                    if (option === item.watch_size) {
                        item.choosen = true
                    }
                    else {
                        item.choosen = false
                    }
                }
            }
        },
        updateSelectedFrameColor(option: string): void {
            if(this.selectedWatchModelFrameColors) {
                for (let item of this.selectedWatchModelFrameColors) {
                    if (option === item.color_name) {
                        item.choosen = true
                    }
                    else {
                        item.choosen = false
                    }
                }
            }
        },
        chooseFrameColor(name: string = ''): void {
            if (name === '') {
                /* this.selectedWatchModel?.frame_colors.forEach(color=>{
                    color.choosen = false
                }) */
                if(!(this.selectedWatchModel?.frame_colors.find(color=>color.choosen))) {
                    this.selectedWatchModel?this.selectedWatchModel.frame_colors[0].choosen = true:''
                }
            }
            else {
                this.selectedWatchModel?.frame_colors.forEach(color => {
                    if (color.color_name === name) {
                        color.choosen = true
                    }
                    else color.choosen = false
                })
            }
        },
        chooseStrapModel(name: string) {
            if(this.selectedWatchModel) {
                this.selectedWatchModel.watch_straps.forEach(strap=>{
                    if(strap.strap_name === name) {
                        strap.choosen = true
                    }
                    else strap.choosen = false
                })
                this.steps.strap.isChoosen = true
            }
        }
    },
    getters: {
        selectedWatchModel(): singleWatchModelType | null {
            if (this.watchModels) {
                for (let model of this.watchModels) {
                    if (model.choosen) {
                        this.steps.model.isChoosen = model.frame_colors.find(color=>color.choosen)?true:false
                        return model
                    }
                }
                this.steps.model.isChoosen = false
                return null
            }
            this.steps.model.isChoosen = false
            return null
        },
        selectedWatchModelAllSizes(): watchModelSizesType | null {
            if (this.selectedWatchModel) {
                return this.selectedWatchModel.watch_sizes
            }
            return null
        },
        selectedWatchModelSize(): watchModelSizesType[0] | null {
            if (this.selectedWatchModelAllSizes) {
                return this.selectedWatchModelAllSizes.find(size => size.choosen) || null
            }
            return null
        },
        selectedWatchModelFrameColors(): frameColorsType | null {
            if (this.selectedWatchModel) {
                return this.selectedWatchModel.frame_colors
            }
            return null
        },
        selectedFrameColor(): frameColorsType[0] | null {
            if (this.selectedWatchModel) {
                return this.selectedWatchModel.frame_colors.find(color => color.choosen) || null
            }
            return null
        },
        prevStepQuery(): string | null {
            if (this.currentStepNum - 1 > 0) {
                for (let item in this.steps) {
                    const id = this.steps[item as keyof configuratorSteps].id
                    if (id === this.currentStepNum - 1) {
                        return this.steps[item as keyof configuratorSteps].queryParam
                    }
                }
                return null
            }
            else {
                for (let item in this.steps) {
                    const id = this.steps[item as keyof configuratorSteps].id
                    if (id === 1) {
                        return this.steps[item as keyof configuratorSteps].queryParam
                    }
                }
                return null
            }
        },
        nextStepQuery(): string | null {
            if (this.currentStepNum !== this.stepsAmount) {
                for (let item in this.steps) {
                    const id = this.steps[item as keyof configuratorSteps].id
                    if (id === this.currentStepNum + 1) {
                        return this.steps[item as keyof configuratorSteps].queryParam
                    }
                }
            }
            return null
        },
        pageProgress(): string {
            const ratio = this.currentStepNum / this.stepsAmount
            return `calc(${ratio * 100}% - ${(this.stepsAmount - this.currentStepNum) * 10}px)`
        }
    }
})
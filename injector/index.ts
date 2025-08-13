import { IMainViewModel } from "@/lib/main/view-model/main-view-model";
import container from "./container.injector";
import { MainType } from "./type.injector";

const mainViewModel = container.get<IMainViewModel>(MainType.ViewModel);

export {
    mainViewModel
}
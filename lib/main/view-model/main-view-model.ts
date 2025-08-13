import { injectable } from "inversify";
import { makeAutoObservable } from "mobx";

export interface IMainViewModel {
    getIsSidebarOpen: () => boolean;
    toggleSidebar: () => void;
}

@injectable()
export class MainViewModel implements IMainViewModel {
    private isSidebarOpen: boolean;

    constructor() {
        this.isSidebarOpen = false;

        makeAutoObservable(this)
    }

    getIsSidebarOpen = () => {
        return this.isSidebarOpen;
    }

    toggleSidebar = () => {
        this.isSidebarOpen = !this.isSidebarOpen;
    }
}
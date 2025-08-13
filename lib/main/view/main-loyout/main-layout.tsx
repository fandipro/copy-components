"use client"
import Sidebar from "../sidebar/sidebar"
import { IMainViewModel } from "../../view-model/main-view-model"
import { observer } from "mobx-react-lite"

interface Props {
    children: React.ReactNode
    vm: IMainViewModel
}

const MainLayout = observer(({
    children,
    vm
}: Props) => {
    return (
        <main className="bg-zinc-200 h-screen overflow-hidden flex p-6">
            <Sidebar 
                menus={[]}
                toggleSidebar={vm.toggleSidebar}
                isSidebarOpen={vm.getIsSidebarOpen()} 
            />
            <div className="flex-1 lg:ml-0 px-6 py-4 overflow-auto">
                {children}
            </div>
        </main>
    )
})

export default MainLayout
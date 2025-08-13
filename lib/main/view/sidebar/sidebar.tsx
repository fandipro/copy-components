"use client"

import { observer } from "mobx-react-lite"
import { twMerge } from "tailwind-merge"

interface Props {
    menus: Array<any>
    isSidebarOpen: boolean
    toggleSidebar: () => void
}

const SidebarOverlay = ({ isOpen, toggleSidebar }: { isOpen: boolean, toggleSidebar: () => void }) => {
    if (!isOpen) return null
    return (
        <div 
            className={`fixed inset-0 bg-black opacity-80 z-40 lg:hidden`}
            onClick={toggleSidebar}
        />
    )
}

const HamburgerToggleButton = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
    return (
        <button
            onClick={toggleSidebar}
            className="fixed top-4 left-4 z-50 p-2 rounded-md bg-background cursor-pointer shadow-md lg:hidden"
        >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
        </button>
    )
}

const Sidebar = observer(({
    menus,
    isSidebarOpen,
    toggleSidebar
}: Props) => {

    return (
        <>
            {/* Mobile overlay */}
            <SidebarOverlay isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
            {/* Mobile toggle button */}
            <HamburgerToggleButton toggleSidebar={toggleSidebar} />
            {/* Sidebar */}
            <aside className={twMerge(
                `fixed lg:static inset-y-0 left-0 z-50 w-64 lg:w-80 h-full bg-background rounded-sm lg:translate-x-0 flex flex-col`,
                'transform transition-transform duration-300 ease-in-out',
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="p-4 border-b border-border">
                    <h1 className="text-xl font-semibold">Copy Component</h1>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                    {/* Menu content will go here */}
                </div>
            </aside>
        </>
    )
})

export default Sidebar
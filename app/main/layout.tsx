"use client"
import { mainViewModel } from "@/injector"
import MainLayout from "@/lib/main/view/main-loyout/main-layout"

interface Props {
    children: React.ReactNode,
}

const Layout = ({
    children,
}: Props) => {
    return (
        <MainLayout vm={mainViewModel}>
            {children}
        </MainLayout>
    )
}

export default Layout
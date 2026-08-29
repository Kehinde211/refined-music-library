import { Outlet } from "react-router-dom"
import NavBar from "./NavBar"
import { Footer } from "./Footer"

export const Layout = () => {
    return (
        <>
        <NavBar />
        <main>
            <Outlet />
        </main>
        <Footer />
        </>
    )
}
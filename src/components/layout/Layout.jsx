import { Outlet } from "react-router-dom";
import HeaderBar from "../header/Header";
import FooterBar from "../footer/Footer";

function Layout() {
    return (
        <>
            <HeaderBar />
            <Outlet />
            <FooterBar />
        </>
    )
}

export default Layout;

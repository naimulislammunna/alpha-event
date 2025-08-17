import { Outlet } from "react-router-dom";
import Navber from "../Components/Navber";

const HomeLayout = () => {
    return (
        <>
            <Navber />
            <Outlet />
        </>
    );
};

export default HomeLayout;
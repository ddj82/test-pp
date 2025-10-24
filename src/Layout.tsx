import { Outlet } from "react-router-dom";

const Layout = () => {
    return (
        <div className="h-full">
            <main className="h-full">
                <Outlet/>
            </main>
        </div>
    );
};

export default Layout;

import {Route, BrowserRouter as Router, Routes} from "react-router-dom";
import Layout from "../Layout.tsx";
import Home from "../components/pages/Home.tsx";
import LumaTest from "../components/pages/LumaTest.tsx";
import ScrollView from "../components/pages/ScrollView.tsx";

const AppRouter = () => {
    return (
        <Router>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home/>} />
                    <Route path="/luma" element={<LumaTest/>} />
                    <Route path="/dj" element={<ScrollView/>} />
                </Route>
            </Routes>
        </Router>
    );
};

export default AppRouter;

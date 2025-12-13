import { BrowserRouter, Routes, Route } from 'react-router-dom';

import "./index.css";
import App from "./App.jsx";


function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App mode="vocaburary" />} />
                <Route path="/vocaburary" element={<App mode="vocaburary" />} />
                <Route path="/vocaburary/registration" element={<App mode="registration" />} />
                <Route path="/vocaburary/examination" element={<App mode="examination" />} />
                <Route path="/vocaburary/modification" element={<App mode="modification" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default Router;
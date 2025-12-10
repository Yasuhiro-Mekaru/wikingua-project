// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import { createBrowserRouter, RouterProvider } from "react-router";

// import "./index.css";
// import App from "./App.jsx";
// import Test from "./Test.jsx";


// console.log('Router.jsx is called...');

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <App />,
//   },
//   {
//     path: "/test",
//     element: <Test />,
//   },
// ]);

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <RouterProvider router={router} />
//   </StrictMode>
// );

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import "./index.css";
import App from "./App.jsx";
// import Test from "./Test.jsx";
// import Sample from "./Sample.jsx";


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
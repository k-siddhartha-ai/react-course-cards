
import "bootstrap/dist/css/bootstrap.min.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./form.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./Home.jsx";
import Form from "./Form.jsx";
import Counter from "./counter.jsx";
import Found404 from "./found404.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/form",
        element: <Form />
    },
    {
        path: "/counter",
        element: <Counter />
    },
    {
        path: "*",
        element: <Found404 />
    }
]);

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
);

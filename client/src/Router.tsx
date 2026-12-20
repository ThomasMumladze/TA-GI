import { createBrowserRouter } from "react-router";

import { lazy } from "react";

const App = lazy(() => import("./App"));
const Main = lazy(() => import("./pages/main/Main"));

const Calculator = lazy(() => import("./pages/Calculator"));
const Packages = lazy(() => import("./pages/Packages"));
const OurWork = lazy(() => import("./pages/OurWorks"));
const Blog = lazy(() => import("./pages/Blog"));
const Contact = lazy(() => import("./pages/Contact"));

const AppRouter = createBrowserRouter([
    {
        path: "/tagi",
        element: <App />,
        children: [
            { index: true, element: <Main /> },
            { path: "calculator", element: <Calculator /> },
            { path: "packages", element: <Packages /> },
            { path: "work", element: <OurWork /> },
            { path: "blog", element: <Blog /> },
            { path: "contact", element: <Contact /> },
        ],
    },
]);

export default AppRouter;

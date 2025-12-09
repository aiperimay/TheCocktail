import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home/Home";
import Contact from "./pages/Contact/Contact";
import Welcom from "./pages/Welcom/Welcom"
import Layout from "./Layout/Layout"
import DetaiCocktail from "./pages/DetaiCocktail/DetaiCocktail";

export const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
    
        children: [
            {
                path: "/",
                element: <Home/>
            },
            {
                path: "/welcom",
                element: <Welcom/>
            },
            {
                path: "/contact",
                element: <Contact/>
            },
            {
                path: "/cocktail/:id",
                element: <DetaiCocktail/>
            },
        ]
    }
])

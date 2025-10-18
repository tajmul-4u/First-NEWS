import { createBrowserRouter } from "react-router";
import Header from "../Components/Header";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Pages/Home";
import CategoryNews from "../Pages/CategoryNews";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AuthLayout from "../Layout/AuthLayout";

const router = createBrowserRouter([
    {
        path:'/',
        element: <HomeLayout></HomeLayout>,
        children:[
            {
                path:'',
                Component:Home,
            },
            {
                path:'category/:id',
                Component:CategoryNews,
                loader:()=>fetch('/news.json')
            }
        ]
        
    },
    {
        path:'/auth',
        Component:AuthLayout,
        children:[
            {
                path:'/auth/login',
                Component:Login,
            },
            {
                path:'/auth/register',
                Component:Register
            }
        ]
    },
    {
        path:'/news',
        element:<h3>News layout</h3>
    },
    {
        path:'/*',
        element:<h4>Error 404</h4>
    }

])
export default router;
import Home from "@/pages/Home"
import SignIn from "@/pages/SignIn"
import SignUp from "@/pages/Signup"
import { createBrowserRouter } from "react-router-dom"

export const router = createBrowserRouter([
    {
        path: "/auth/signin",
        element: <SignIn />,
    },
    {
        path: "/auth/signup",
        element: <SignUp />,
    },
    {
        path: "/home",
        element: <Home />,
    }
])

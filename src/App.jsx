import { Footer } from "./layout/footer"
import { Header } from "./layout/header"
import HomePage from "./pages/homePage"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Login } from "./pages/login"
import { Register } from "./pages/register"
import { Booking } from "./pages/Booking"

export default function App() {
    return (
        <>
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    <Route path="/" >
                        <Route index element={<HomePage />} />
                    </Route>
                    <Route path="/booking" element={<Booking />} />
                </Routes>
                <Footer />
            </BrowserRouter>
        </>


    )
}

import { Footer } from "./layout/footer"
import { Header } from "./layout/header"
import HomePage from "./pages/homePage"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Login } from "./pages/login"

export default function App() {
    return (
        <>
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/" >
                        <Route index element={<HomePage />} />
                    </Route>
                </Routes>
                <Footer />
            </BrowserRouter>
        </>


    )
}

import { Footer } from "./layout/footer"
import { Header } from "./layout/header"
import HomePage from "./pages/homePage"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Login } from "./pages/login"
import { Register } from "./pages/register"
import { Booking } from "./pages/Booking"
import { MyBooking } from "./pages/MyBooking"
import { AuthProvider } from "./context/AuthContext"
import { BookingProvider } from "./context/BookingContext"
import { ProtectedRoute } from "./components/ProtectedRoute"

export default function App() {
    return (
        <>
            <BrowserRouter>
                <AuthProvider>
                    <BookingProvider>
                        <Header />
                        <Routes>
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />

                            <Route path="/" >
                            
                                <Route index element={<HomePage />} />
                            </Route>
                            <Route
                                path="/booking"
                                element={
                                    <ProtectedRoute>
                                        <Booking />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/my-booking"
                                element={
                                    <ProtectedRoute>
                                        <MyBooking />
                                    </ProtectedRoute>
                                }
                            />
                        </Routes>
                        <Footer />
                    </BookingProvider>
                </AuthProvider>
            </BrowserRouter>
        </>
    )
}

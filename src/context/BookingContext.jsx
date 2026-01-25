import { createContext, useContext, useState, useEffect } from "react";

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
    const [currentBooking, setCurrentBooking] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Initialize booking state from localStorage
        const storedBooking = localStorage.getItem("currentBooking");

        if (storedBooking) {
            setCurrentBooking(JSON.parse(storedBooking));
        }
        setLoading(false);
    }, []);

    const saveBooking = (bookingData) => {
        const booking = {
            ...bookingData,
            createdAt: new Date().toISOString(),
        };

        localStorage.setItem("currentBooking", JSON.stringify(booking));
        setCurrentBooking(booking);
    };

    const clearBooking = () => {
        localStorage.removeItem("currentBooking");
        setCurrentBooking(null);
    };

    return (
        <BookingContext.Provider
            value={{ currentBooking, saveBooking, clearBooking, loading }}
        >
            {children}
        </BookingContext.Provider>
    );
};

export const useBooking = () => useContext(BookingContext);

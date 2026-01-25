import { Card, CardContent, CardHeader, CardTitle } from '../components/card';
import { Button } from '../components/button';
import { useBooking } from '../context/BookingContext';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, Scissors, User, CheckCircle } from 'lucide-react';
import { useEffect } from 'react';

export function MyBooking() {
    const { currentBooking } = useBooking();
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect to booking page if no booking exists
        if (!currentBooking) {
            navigate('/booking');
        }
    }, [currentBooking, navigate]);

    if (!currentBooking) {
        return null;
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <>
            <div className="min-h-[70vh] py-20 px-4 mt-20">
                <div className="container mx-auto max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-12"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className="inline-flex items-center justify-center w-20 h-20 bg-[#D4AF37] rounded-full mb-6"
                        >
                            <CheckCircle className="w-12 h-12 text-black" />
                        </motion.div>
                        <h1 className="text-4xl font-bold mb-3">Booking Confirmed!</h1>
                        <p className="text-muted-foreground text-lg">
                            Your appointment has been successfully booked
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                    >
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-2xl">Booking Details</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-6">
                                {/* Service Info */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    className="flex items-start gap-4 p-4 border border-border rounded-lg hover:border-[#D4AF37] transition-colors"
                                >
                                    <div className="bg-[#D4AF37]/10 p-3 rounded-lg">
                                        <Scissors className="w-6 h-6 text-[#D4AF37]" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-muted-foreground mb-1">Service</p>
                                        <p className="font-semibold text-lg">{currentBooking.serviceName}</p>
                                        <div className="flex gap-4 mt-2">
                                            <span className="text-sm text-[#D4AF37] font-medium">
                                                {currentBooking.servicePrice}
                                            </span>
                                            <span className="text-sm text-muted-foreground">
                                                {currentBooking.serviceDuration}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Barber Info */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    className="flex items-start gap-4 p-4 border border-border rounded-lg hover:border-[#D4AF37] transition-colors"
                                >
                                    <div className="bg-[#D4AF37]/10 p-3 rounded-lg">
                                        <User className="w-6 h-6 text-[#D4AF37]" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-muted-foreground mb-1">Barber</p>
                                        <p className="font-semibold text-lg">{currentBooking.barberName}</p>
                                        {currentBooking.barberSpecialty && (
                                            <p className="text-sm text-muted-foreground mt-1">
                                                {currentBooking.barberSpecialty}
                                            </p>
                                        )}
                                    </div>
                                </motion.div>

                                {/* Date Info */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    className="flex items-start gap-4 p-4 border border-border rounded-lg hover:border-[#D4AF37] transition-colors"
                                >
                                    <div className="bg-[#D4AF37]/10 p-3 rounded-lg">
                                        <Calendar className="w-6 h-6 text-[#D4AF37]" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-muted-foreground mb-1">Date</p>
                                        <p className="font-semibold text-lg">
                                            {formatDate(currentBooking.date)}
                                        </p>
                                    </div>
                                </motion.div>

                                {/* Time Info */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    className="flex items-start gap-4 p-4 border border-border rounded-lg hover:border-[#D4AF37] transition-colors"
                                >
                                    <div className="bg-[#D4AF37]/10 p-3 rounded-lg">
                                        <Clock className="w-6 h-6 text-[#D4AF37]" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-muted-foreground mb-1">Time</p>
                                        <p className="font-semibold text-lg">{currentBooking.time}</p>
                                    </div>
                                </motion.div>

                                {/* Action Buttons */}
                                <div className="flex gap-4 pt-6">
                                    <motion.div
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="flex-1"
                                    >
                                        <Link to="/" className="block">
                                            <Button
                                                variant="outline"
                                                className="w-full hover:border-[#D4AF37]"
                                            >
                                                Back to Home
                                            </Button>
                                        </Link>
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="flex-1"
                                    >
                                        <Link to="/booking" className="block">
                                            <Button
                                                className="w-full bg-[#D4AF37] text-black hover:bg-[#E5C14D]"
                                            >
                                                Book Another
                                            </Button>
                                        </Link>
                                    </motion.div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </>
    );
}

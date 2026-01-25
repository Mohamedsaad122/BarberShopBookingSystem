
import { Button } from '../components/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/card';
import { RadioGroup, RadioGroupItem } from '../components/radiogroup';
import { Label } from '../components/lable';
import { Calendar } from '../components/calendar';
import { Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";
import { Footer } from 'react-day-picker';
import { useEffect, useState } from "react";
import { getServices } from "../api/services";
import { getBarbers } from "../api/barbers";
import { useBooking } from "../context/BookingContext";





export function Booking() {
    const [step, setStep] = useState(1);
    const [selectedService, setSelectedService] = useState('');
    const [selectedBarber, setSelectedBarber] = useState('');
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState('');
    // const [isLastStep, setIsLastStep] = useState(false);

    const { saveBooking } = useBooking();
    const navigate = useNavigate();


    useEffect(() => {
        getServices().then((res) => {
            console.log(res.data);
        });

        getBarbers().then((res) => {
            console.log(res.data);
        });
    }, []);


    const services = [
        { id: 'haircut', name: 'Classic Haircut', price: '$35', duration: '30 min' },
        { id: 'beard', name: 'Beard Trim & Shaping', price: '$25', duration: '20 min' },
        { id: 'shave', name: 'Hot Towel Shave', price: '$45', duration: '45 min' },
        { id: 'color', name: 'Hair Coloring', price: '$75', duration: '90 min' },
        { id: 'executive', name: 'Executive Package', price: '$95', duration: '90 min' },
        { id: 'kids', name: 'Kids Haircut', price: '$25', duration: '20 min' },
    ];

    const barbers = [
        { id: 'marcus', name: 'Marcus Johnson', specialty: 'Classic & Modern Cuts' },
        { id: 'david', name: 'David Martinez', specialty: 'Fades & Beard Shaping' },
        { id: 'anthony', name: 'Anthony Brown', specialty: 'Traditional Shaves' },
    ];

    const timeSlots = [
        '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
        '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
        '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
        '6:00 PM', '6:30 PM', '7:00 PM',
    ];

    const handleNext = () => {
        // step < 4 && setStep(step + 1);
        if (step < 4) setStep(step + 1);
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = () => {
        const selectedServiceData = services.find((s) => s.id === selectedService);
        const selectedBarberData = barbers.find((b) => b.id === selectedBarber);

        const bookingData = {
            serviceId: selectedService,
            serviceName: selectedServiceData?.name,
            servicePrice: selectedServiceData?.price,
            serviceDuration: selectedServiceData?.duration,
            barberId: selectedBarber,
            barberName: selectedBarberData?.name,
            barberSpecialty: selectedBarberData?.specialty,
            date: selectedDate?.toISOString(),
            time: selectedTime,
        };

        console.log('Booking confirmed:', bookingData);

        // Save booking to context
        saveBooking(bookingData);

        // Navigate to my booking page
        navigate('/my-booking');
    };


    const getSelectedServiceName = () =>
        services.find((s) => s.id === selectedService)?.name || '';

    const getSelectedBarberName = () =>
        barbers.find((b) => b.id === selectedBarber)?.name || '';

    return (
        <>
            <div className="min-h-[70vh] py-20 px-4 mt-20">
                <div className="container mx-auto max-w-4xl">

                    {/* Steps */}
                    <div className="mb-12 flex items-center justify-between">
                        {[1, 2, 3, 4].map((s) => (
                            <div key={s} className="flex flex-col items-center flex-1">
                                <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${step >= s
                                        ? 'bg-[#D4AF37] border-[#D4AF37] text-black'
                                        : 'border-border text-muted-foreground'
                                        }`}
                                >
                                    {step > s ? <Check /> : s}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Step 1 */}
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.4 }}
                            >
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Select a Service</CardTitle>
                                    </CardHeader>

                                    <CardContent>
                                        <RadioGroup
                                            value={selectedService}
                                            onValueChange={setSelectedService}
                                        >
                                            {services.map((service) => (
                                                <motion.div
                                                    key={service.id}
                                                    whileHover={{ scale: 1.03 }}
                                                    whileTap={{ scale: 0.97 }}
                                                    transition={{ type: "spring", stiffness: 300 }}
                                                    className={`p-4 border rounded-lg cursor-pointer ${selectedService === service.id
                                                        ? "border-[#D4AF37] bg-[#D4AF37]/10"
                                                        : "border-border"
                                                        }`}
                                                    onClick={() => setSelectedService(service.id)}
                                                >
                                                    <RadioGroupItem value={service.id} />
                                                    <Label>{service.name}</Label>
                                                </motion.div>
                                            ))}
                                        </RadioGroup>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Step 2 */}
                    <AnimatePresence mode="wait">
                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.4 }}
                            >
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Choose Your Barber</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <RadioGroup value={selectedBarber} onValueChange={setSelectedBarber}>
                                            {barbers.map((barber) => (
                                                <motion.div
                                                    key={barber.id}
                                                    whileHover={{ scale: 1.03 }}
                                                    whileTap={{ scale: 0.97 }}
                                                    transition={{ type: "spring", stiffness: 300 }}
                                                    onClick={() => setSelectedBarber(barber.id)}
                                                    className={`p-4 border rounded-lg cursor-pointer ${selectedBarber === barber.id
                                                        ? "border-[#D4AF37] bg-[#D4AF37]/10"
                                                        : "border-border"
                                                        }`}
                                                >
                                                    <RadioGroupItem value={barber.id} />
                                                    <Label>{barber.name}</Label>
                                                </motion.div>
                                            ))}
                                        </RadioGroup>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Step 3 */}
                    <AnimatePresence mode="wait">
                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4 }}
                            >
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Select Date & Time</CardTitle>
                                    </CardHeader>

                                    <CardContent>
                                        <h3 className="text-sm font-medium mb-3">Choose Date</h3>
                                        {/* Calendar */}
                                        <Calendar
                                            mode="single"
                                            required
                                            selected={selectedDate}
                                            onSelect={(date) => {
                                                setSelectedDate(date);
                                                setSelectedTime(""); // مهم جدًا: Reset الوقت لما التاريخ يتغير
                                            }}
                                            disabled={(date) => {
                                                const today = new Date();
                                                today.setHours(0, 0, 0, 0);
                                                return date < today;
                                            }}
                                        />

                                        {/* Time Slots */}
                                        <div className="grid grid-cols-3 gap-2 mt-6">
                                            {selectedDate ? (
                                                timeSlots.map((time) => (
                                                    <motion.div
                                                        key={time}
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        transition={{ type: "spring", stiffness: 300 }}
                                                    >
                                                        <Button
                                                            onClick={() => setSelectedTime(time)}
                                                            variant={selectedTime === time ? "default" : "outline"}
                                                            className={`w-full ${selectedTime === time
                                                                ? "bg-[#D4AF37] text-black hover:bg-[#E5C14D]"
                                                                : "hover:border-[#D4AF37]"
                                                                }`}
                                                        >
                                                            {time}
                                                        </Button>
                                                    </motion.div>
                                                ))
                                            ) : (
                                                <p className="col-span-3 text-center text-muted-foreground py-6">
                                                    Please select a date first
                                                </p>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>


                    {/* Step 4 */}
                    <AnimatePresence mode="wait">
                        {step === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.4 }}
                            >
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Confirm Booking</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Service</span>
                                            <span className="font-semibold">{getSelectedServiceName()}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Barber</span>
                                            <span className="font-semibold">{getSelectedBarberName()}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Date</span>
                                            <span className="font-semibold">{selectedDate?.toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Time</span>
                                            <span className="font-semibold">{selectedTime}</span>
                                        </div>

                                        <motion.div
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.97 }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            <Button
                                                className="w-full bg-[#D4AF37] text-black hover:bg-[#E5C14D]"
                                                onClick={handleSubmit}
                                            >
                                                Confirm Booking
                                            </Button>
                                        </motion.div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Navigation */}
                    <div className="flex justify-between mt-8">
                        <Button onClick={handleBack} disabled={step === 1} variant="outline">
                            Back
                        </Button>

                        <Button
                            onClick={handleNext}
                            className={`${step === 4 && 'hidden'} bg-[#D4AF37] text-black`}
                            disabled={
                                (step === 1 && !selectedService) ||  // لازم يختار خدمة قبل Next
                                (step === 2 && !selectedBarber) ||   // لازم يختار حلاق قبل Next
                                (step === 3 && (!selectedDate || !selectedTime)) // لازم يختار تاريخ ووقت
                            }
                        >
                            Next
                        </Button>
                    </div>

                </div>
            </div>
            <Footer />
        </>

    );
}


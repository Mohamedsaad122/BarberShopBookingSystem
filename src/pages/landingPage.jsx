import { Clock, MapPin, Scissors, Star } from "lucide-react";
import { Card, CardContent } from "../components/card";
import { ImageWithFallback } from "../components/ImageWithFallback"
import { Link  } from "react-router-dom"
import { Button } from "../components/button";
import { motion } from "framer-motion";

export default function LandingPage() {


  const services = [
    { name: 'Classic Haircut', description: 'Traditional cut styled to perfection', duration: '30 min', price: '$35' },
    { name: 'Beard Trim & Shaping', description: 'Expert beard grooming and styling', duration: '20 min', price: '$25' },
    { name: 'Hot Towel Shave', description: 'Luxurious straight razor shave', duration: '45 min', price: '$45' },
    { name: 'Hair Coloring', description: 'Professional color treatment', duration: '90 min', price: '$75' },
    { name: 'Executive Package', description: 'Haircut, beard trim & hot towel shave', duration: '90 min', price: '$95' },
    { name: 'Kids Haircut', description: 'Gentle styling for children', duration: '20 min', price: '$25' },
  ];

  const barbers = [
    { name: 'Marcus Johnson', experience: '12 Years Experience', specialty: 'Classic & Modern Cuts', rating: 4.9, image: 'https://images.unsplash.com/photo-1732314287829-f1da598a5b77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBiYXJiZXJ8ZW58MXx8fHwxNzY2NDE4NDAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { name: 'David Martinez', experience: '8 Years Experience', specialty: 'Fades & Beard Shaping', rating: 4.8, image: 'https://images.unsplash.com/photo-1547648946-2b1fd7eab923?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBjdXR0aW5nJTIwaGFpcnxlbnwxfHx8fDE3NjY0ODE5NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { name: 'Anthony Brown', experience: '15 Years Experience', specialty: 'Traditional Shaves', rating: 5.0, image: 'https://images.unsplash.com/photo-1759134198561-e2041049419c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiYXJiZXJzaG9wfGVufDF8fHx8MTc2NjUwMjUyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
  ];

  const hours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 8:00 PM' },
    { day: 'Saturday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Sunday', hours: '10:00 AM - 4:00 PM' },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const cardHover = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.97 },
  };

  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <motion.section
        className="relative h-screen flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={"https://images.unsplash.com/photo-1627238772768-e3d0ccb1adb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY2NTAyNTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"}
            alt="Barber Shop Interior"
            width={1920}
            height={1080}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Book Your Style.
            <br />
            <span className="text-[#D4AF37]">Own Your Time.</span>
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            Experience premium grooming with the best barbers in town
          </motion.p>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6 }}>
            <Link to="/booking">
              <button className="bg-[#D4AF37] hover:bg-[#E5C14D] text-black px-4 py-2 text-xl font-semibold rounded-md cursor-pointer">
                Book Appointment
              </button>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section
        id="services"
        className="py-20 bg-background"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.1 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 ">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <motion.div key={service.name} variants={fadeInUp} {...cardHover}>
                <Card className="bg-card border-border hover:border-[#D4AF37] transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <Scissors className="h-8 w-8 text-[#D4AF37]" />
                      <span className="text-2xl font-bold text-[#D4AF37]">
                        {service.price}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {service.name}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {service.description}
                    </p>
                    <div className="flex items-center text-muted-foreground">
                      <Clock className="h-4 w-4 mr-2" />
                      <span>{service.duration}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Barbers Section */}
      <motion.section
        id="barbers"
        className="py-20 bg-secondary/30"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.15 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Meet Our Barbers
            </h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {barbers.map((barber) => (
              <motion.div key={barber.name} variants={fadeInUp} {...cardHover}>
                <Card className="bg-card border-border overflow-hidden hover:border-[#D4AF37] transition-all duration-300">
                  <div className="aspect-square relative overflow-hidden">
                    <ImageWithFallback
                      src={barber.image}
                      alt={barber.name}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-2">
                    <h3 className="text-xl font-bold text-foreground mb-2">{barber.name}</h3>
                    <p className="text-[#D4AF37] mb-2">{barber.experience}</p>
                    <p className="text-muted-foreground mb-4">{barber.specialty}</p>
                    <div className="flex items-center">
                      <Star className="h-5 w-5 text-[#D4AF37] fill-[#D4AF37]" />
                      <span className="ml-2 text-foreground">{barber.rating}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Working Hours Section */}
      <motion.section
        className="py-20 bg-background"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.15 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Opening Hours
              </h2>
              <div className="w-24 h-1 bg-[#D4AF37] mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {hours.map((item) => (
                <motion.div key={item.day} variants={fadeInUp} {...cardHover}>
                  <Card className="bg-card border-border text-center">
                    <CardContent className="p-8">
                      <Clock className="h-12 w-12 text-[#D4AF37] mx-auto mb-4" />
                      <h3 className="text-lg font-bold text-foreground mb-2">{item.day}</h3>
                      <p className="text-muted-foreground">{item.hours}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Location Section */}
      <motion.section
        className="py-20 bg-secondary/30"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.15 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Visit Us
            </h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8" />

            <motion.div variants={fadeInUp} {...cardHover}>
              <Card className="bg-card border-border">
                <CardContent className="p-8">
                  <div className="flex flex-col items-center">
                    <MapPin className="h-16 w-16 text-[#D4AF37] mb-6" />
                    <h3 className="text-2xl font-bold text-foreground mb-4">Elite Cuts Barber Shop</h3>
                    <p className="text-lg text-muted-foreground mb-6">
                      123 Main Street, Downtown<br />City, State 12345
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button className="bg-[#D4AF37] hover:bg-[#E5C14D] text-black cursor-pointer ">
                        Get Directions
                      </Button>
                      <Button variant="outline" className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black cursor-pointer">
                        Call Us: (555) 123-4567
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.section>

    </div>
  )
}

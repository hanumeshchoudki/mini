import { motion } from 'motion/react';
import { Zap, Battery, Clock, Shield, Gift, Calendar, X, MapPin, TrendingUp } from 'lucide-react';
import { BookingPanel } from './BookingPanel';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const benefits = [
    {
      icon: Clock,
      title: 'On-Demand Delivery',
      description: 'Get batteries delivered within 30 minutes of booking',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      icon: Calendar,
      title: 'Book in Advance',
      description: 'Schedule deliveries up to 30 days ahead',
      color: 'from-blue-400 to-purple-500'
    },
    {
      icon: X,
      title: 'Free Cancellation',
      description: 'Cancel anytime before dispatch at no charge',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: Shield,
      title: 'Quality Assured',
      description: '100% tested and certified batteries',
      color: 'from-pink-400 to-orange-500'
    },
    {
      icon: MapPin,
      title: 'Real-time Tracking',
      description: 'Track your delivery partner on live GPS',
      color: 'from-orange-400 to-red-500'
    },
    {
      icon: Gift,
      title: 'Loyalty Rewards',
      description: 'Earn points and get exclusive discounts',
      color: 'from-green-400 to-cyan-500'
    }
  ];

  const stats = [
    { value: '50K+', label: 'Happy Customers' },
    { value: '1L+', label: 'Batteries Delivered' },
    { value: '500+', label: 'Delivery Partners' },
    { value: '4.8★', label: 'Average Rating' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Image */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1667123057116-40cbf20e5a9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMHZlaGljbGUlMjBjaGFyZ2luZyUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzYyNzQ5Mzg2fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="EV Charging"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        </div>

        {/* Animated Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.5, 0.3, 0.5]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              {/* Logo/Brand */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="inline-flex items-center gap-3 mb-6"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-cyan-500 blur-2xl opacity-50" />
                  <Zap className="w-16 h-16 text-cyan-400 relative fill-cyan-400" />
                </div>
                <div>
                  <h1 className="text-5xl sm:text-6xl">
                    <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                      ನಮ್ಮ
                    </span>{' '}
                    <span className="text-white">Charge</span>
                  </h1>
                </div>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-3xl sm:text-4xl text-white mb-4"
              >
                Power on Demand
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-xl text-gray-300 mb-4"
              >
                ಶಕ್ತಿ ಆನ್ ಡಿಮಾಂಡ್
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg text-gray-400 mb-8 max-w-xl mx-auto lg:mx-0"
              >
                Like Uber for EV batteries. Get fully charged batteries delivered to your location within minutes. Real-time tracking, instant booking, and reliable service.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Button
                  onClick={() => onNavigate('signup')}
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-6 text-lg group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center">
                    <Zap className="w-5 h-5 mr-2 fill-white" />
                    Get Started
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
                </Button>
                
                <Button
                  onClick={() => onNavigate('about')}
                  variant="outline"
                  className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-lg"
                >
                  Learn More
                </Button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12"
              >
                {stats.map((stat, index) => (
                  <div key={index} className="text-center lg:text-left">
                    <div className="text-2xl sm:text-3xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-400 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Booking Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <BookingPanel onNavigate={onNavigate} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl text-white mb-4">
              Why Choose <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">ನಮ್ಮ Charge</span>?
            </h2>
            <p className="text-gray-400 text-lg">
              Experience the future of battery delivery
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-black/50 backdrop-blur-xl border-white/10 hover:border-cyan-500/30 transition-all duration-300 h-full group">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${benefit.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        <benefit.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white text-lg mb-2">{benefit.title}</h3>
                        <p className="text-gray-400 text-sm">{benefit.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl text-white mb-4">How It Works</h2>
            <p className="text-gray-400 text-lg">Simple, fast, and reliable</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Book', description: 'Choose your battery type and schedule delivery' },
              { step: '02', title: 'Track', description: 'Monitor your delivery partner in real-time on GPS' },
              { step: '03', title: 'Receive', description: 'Get your fully charged battery at your doorstep' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="text-center relative"
              >
                <div className="text-6xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent opacity-20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl text-white mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/3 left-full w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-2xl p-12 backdrop-blur-xl"
          >
            <h2 className="text-4xl text-white mb-4">
              Ready to Power Up?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Join thousands of satisfied customers and delivery partners
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => onNavigate('signup')}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-6 text-lg"
              >
                <Battery className="w-5 h-5 mr-2" />
                Sign Up Now
              </Button>
              <Button
                onClick={() => onNavigate('signup')}
                variant="outline"
                className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-lg"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                Become a Partner
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

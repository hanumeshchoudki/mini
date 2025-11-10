import { motion } from 'motion/react';
import { 
  Zap, Battery, MapPin, Shield, Clock, Gift, 
  Users, TrendingUp, Award, Heart, Leaf, DollarSign,
  CheckCircle2, X, Calendar, Star
} from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const features = [
    {
      icon: Clock,
      title: 'Instant Delivery',
      description: 'Book now and get your battery delivered in as fast as 30 minutes',
      badge: 'Most Popular'
    },
    {
      icon: Calendar,
      title: 'Advance Booking',
      description: 'Schedule deliveries up to 30 days in advance for planned trips',
      badge: 'Pro Feature'
    },
    {
      icon: X,
      title: 'Free Cancellation',
      description: 'Cancel your booking anytime before dispatch without any charges',
      badge: 'No Hidden Fees'
    },
    {
      icon: MapPin,
      title: 'Real-time GPS Tracking',
      description: 'Track your delivery partner live on the map and see exact ETA',
      badge: 'Live Updates'
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: '100% tested, certified, and insured batteries for your safety',
      badge: 'Certified'
    },
    {
      icon: Gift,
      title: 'Loyalty Rewards',
      description: 'Earn points on every order and redeem for discounts and perks',
      badge: 'Save More'
    }
  ];

  const stats = [
    { icon: Users, value: '50,000+', label: 'Active Users', color: 'from-cyan-400 to-blue-500' },
    { icon: Battery, value: '1,00,000+', label: 'Batteries Delivered', color: 'from-blue-400 to-purple-500' },
    { icon: TrendingUp, value: '500+', label: 'Delivery Partners', color: 'from-purple-400 to-pink-500' },
    { icon: Award, value: '4.8/5', label: 'Average Rating', color: 'from-orange-400 to-red-500' },
    { icon: Clock, value: '25 min', label: 'Avg Delivery Time', color: 'from-green-400 to-cyan-500' },
    { icon: Leaf, value: '2000T', label: 'CO₂ Saved', color: 'from-emerald-400 to-teal-500' }
  ];

  const benefits = [
    { 
      title: 'For Customers',
      items: [
        'Instant battery delivery to any location',
        'Multiple battery types and capacities',
        'Transparent pricing with no hidden costs',
        'Track delivery in real-time',
        '24/7 customer support',
        'Loyalty rewards and referral bonuses'
      ],
      color: 'cyan'
    },
    { 
      title: 'For Delivery Partners',
      items: [
        'Flexible working hours',
        'Competitive earnings per delivery',
        'Weekly payouts guaranteed',
        'Insurance coverage included',
        'Easy-to-use partner app',
        'Performance bonuses and incentives'
      ],
      color: 'orange'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black pt-24 pb-12">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1668928631611-b55ac06e3e75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwbmlnaHQlMjBsaWdodHMlMjBibHVlfGVufDF8fHx8MTc2Mjc0OTM4Nnww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="City"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-500 blur-2xl opacity-50" />
                <Zap className="w-16 h-16 text-cyan-400 relative fill-cyan-400" />
              </div>
              <h1 className="text-5xl sm:text-6xl">
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  ನಮ್ಮ
                </span>{' '}
                <span className="text-white">Charge</span>
              </h1>
            </div>
            
            <h2 className="text-3xl sm:text-4xl text-white mb-4">
              Revolutionizing EV Battery Delivery
            </h2>
            <p className="text-xl text-gray-300 mb-2">
              ಶಕ್ತಿ ಆನ್ ಡಿಮಾಂಡ್ • Power on Demand
            </p>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              India's first on-demand EV battery delivery platform, connecting customers with delivery partners for instant, reliable, and sustainable power solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-black/50 backdrop-blur-xl border-white/10 text-center h-full">
                  <CardContent className="pt-6">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-3`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className={`text-2xl bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl text-white mb-4">
              Premium <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Features</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Everything you need for a seamless battery delivery experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl border-white/10 hover:border-cyan-500/30 transition-all duration-300 h-full group relative overflow-hidden">
                  {/* Badge */}
                  <div className="absolute top-4 right-4">
                    <div className="bg-cyan-500/20 border border-cyan-500/30 px-2 py-1 rounded-full text-xs text-cyan-400">
                      {feature.badge}
                    </div>
                  </div>

                  <CardContent className="pt-6">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-white text-xl mb-3">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl text-white mb-4">Benefits & Rewards</h2>
            <p className="text-gray-400 text-lg">
              Value for everyone in our ecosystem
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Card className={`bg-gradient-to-br ${
                  benefit.color === 'cyan' 
                    ? 'from-cyan-500/10 to-blue-500/10 border-cyan-500/20' 
                    : 'from-orange-500/10 to-pink-500/10 border-orange-500/20'
                } backdrop-blur-xl h-full`}>
                  <CardContent className="pt-6">
                    <h3 className={`text-2xl text-white mb-6 flex items-center gap-2`}>
                      {benefit.color === 'cyan' ? (
                        <Users className="w-6 h-6 text-cyan-400" />
                      ) : (
                        <Heart className="w-6 h-6 text-orange-400" />
                      )}
                      {benefit.title}
                    </h3>
                    <ul className="space-y-3">
                      {benefit.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                            benefit.color === 'cyan' ? 'text-cyan-400' : 'text-orange-400'
                          }`} />
                          <span className="text-gray-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 text-center"
          >
            <Leaf className="w-16 h-16 text-green-400 mx-auto mb-6" />
            <h2 className="text-3xl text-white mb-4">Our Mission</h2>
            <p className="text-gray-300 text-lg mb-6">
              To accelerate the adoption of electric vehicles by making battery charging and swapping accessible, affordable, and convenient for everyone in India.
            </p>
            <p className="text-gray-400 mb-8">
              We're committed to building a sustainable future by reducing carbon emissions, creating earning opportunities for delivery partners, and providing seamless power solutions for EV users across the country.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-green-400" />
                <span>Carbon Neutral</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-600" />
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-pink-400" />
                <span>Community First</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-600" />
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>Quality Assured</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl text-white mb-4">
              Join the <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">ನಮ್ಮ Charge</span> Revolution
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Be part of India's growing EV ecosystem
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => onNavigate('signup')}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-6 text-lg"
              >
                <Battery className="w-5 h-5 mr-2" />
                Get Started Today
              </Button>
              <Button
                onClick={() => onNavigate('home')}
                variant="outline"
                className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-lg"
              >
                Explore Features
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

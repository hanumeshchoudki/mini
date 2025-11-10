import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { GPSMap } from './GPSMap';
import { useAuth } from '../utils/auth';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { Clock, Battery, MapPin, CheckCircle2, XCircle, Zap, Calendar, Package } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Booking {
  id: string;
  batteryType: string;
  batterySize: string;
  deliveryTime: string;
  location: string;
  status: string;
  createdAt: string;
  estimatedDeliveryTime: number;
  driverId?: string;
  driverName?: string;
}

export function UserDashboard() {
  const { user, accessToken } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);

  useEffect(() => {
    fetchBookings();
    const interval = setInterval(fetchBookings, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8cbb7c2d/bookings`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        setBookings(data.bookings);
        const active = data.bookings.find((b: Booking) => 
          b.status === 'accepted' || b.status === 'pending'
        );
        setActiveBooking(active || null);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'accepted': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30';
      case 'delivered': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'cancelled': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'accepted': return <Zap className="w-4 h-4" />;
      case 'delivered': return <CheckCircle2 className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-white mb-2">
            Welcome back, <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{user?.name}</span>! 👋
          </h1>
          <p className="text-gray-400">Track your battery deliveries in real-time</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Section */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-black/50 backdrop-blur-xl border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                  Live Tracking
                </CardTitle>
                <CardDescription className="text-gray-400">
                  {activeBooking ? 'Your delivery is on the way!' : 'No active deliveries'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-96 rounded-xl overflow-hidden">
                  <GPSMap
                    userLocation={{ lat: 12.9716, lng: 77.5946 }}
                    driverLocation={{ lat: 12.9916, lng: 77.6146 }}
                    showDriver={!!activeBooking && activeBooking.status === 'accepted'}
                  />
                </div>

                {activeBooking && activeBooking.status === 'accepted' && (
                  <div className="mt-4 p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-white mb-1">Delivery in progress</p>
                        <p className="text-sm text-gray-400">
                          Driver: {activeBooking.driverName || 'Assigned'}
                        </p>
                      </div>
                      <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                        <Zap className="w-3 h-3 mr-1" />
                        Active
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Estimated arrival</span>
                        <span className="text-white">{activeBooking.estimatedDeliveryTime} mins</span>
                      </div>
                      <Progress value={65} className="h-2" />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/20 backdrop-blur-xl">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <Battery className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-2xl text-white">{bookings.length}</p>
                      <p className="text-sm text-gray-400">Total Orders</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20 backdrop-blur-xl">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <p className="text-2xl text-white">
                        {bookings.filter(b => b.status === 'delivered').length}
                      </p>
                      <p className="text-sm text-gray-400">Delivered</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500/10 to-pink-500/10 border-orange-500/20 backdrop-blur-xl">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-orange-400 fill-orange-400" />
                    </div>
                    <div>
                      <p className="text-2xl text-white">
                        {bookings.filter(b => b.status === 'accepted' || b.status === 'pending').length}
                      </p>
                      <p className="text-sm text-gray-400">Active</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Bookings List */}
          <div className="space-y-6">
            <Card className="bg-black/50 backdrop-blur-xl border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Recent Bookings</CardTitle>
                <CardDescription className="text-gray-400">
                  Your order history
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {loading ? (
                  <div className="text-center py-8 text-gray-400">Loading...</div>
                ) : bookings.length === 0 ? (
                  <div className="text-center py-8">
                    <Battery className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-400">No bookings yet</p>
                    <p className="text-sm text-gray-500 mt-1">Book your first battery delivery!</p>
                  </div>
                ) : (
                  bookings.slice(0, 5).map((booking) => (
                    <div
                      key={booking.id}
                      className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <p className="text-white text-sm mb-1">
                            {booking.batteryType} • {booking.batterySize}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-gray-400">
                            <MapPin className="w-3 h-3" />
                            {booking.location}
                          </div>
                        </div>
                        <Badge className={getStatusColor(booking.status)}>
                          {getStatusIcon(booking.status)}
                          <span className="ml-1 capitalize">{booking.status}</span>
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                        <Calendar className="w-3 h-3" />
                        {new Date(booking.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

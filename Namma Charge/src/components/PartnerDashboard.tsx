import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { GPSMap } from './GPSMap';
import { useAuth } from '../utils/auth';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { 
  Battery, MapPin, Clock, TrendingUp, DollarSign, 
  Package, CheckCircle2, Zap, Calendar, User 
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Booking {
  id: string;
  userId: string;
  userName: string;
  batteryType: string;
  batterySize: string;
  deliveryTime: string;
  location: string;
  status: string;
  createdAt: string;
  estimatedDeliveryTime: number;
  driverId?: string;
}

export function PartnerDashboard() {
  const { user, accessToken } = useAuth();
  const [availableBookings, setAvailableBookings] = useState<Booking[]>([]);
  const [activeBookings, setActiveBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
    const interval = setInterval(fetchBookings, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchBookings = async () => {
    try {
      // Fetch available bookings
      const availableRes = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8cbb7c2d/available-bookings`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );

      const availableData = await availableRes.json();
      if (availableData.success) {
        setAvailableBookings(availableData.bookings);
      }

      // Fetch driver's active bookings
      const activeRes = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8cbb7c2d/driver-bookings`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );

      const activeData = await activeRes.json();
      if (activeData.success) {
        setActiveBookings(activeData.bookings.filter((b: Booking) => b.status !== 'delivered'));
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const acceptBooking = async (bookingId: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8cbb7c2d/bookings/${bookingId}/accept`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        toast.success('Booking accepted! Navigate to customer location.');
        fetchBookings();
      } else {
        toast.error(data.error || 'Failed to accept booking');
      }
    } catch (error) {
      console.error('Error accepting booking:', error);
      toast.error('Failed to accept booking');
    }
  };

  const updateBookingStatus = async (bookingId: string, status: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8cbb7c2d/bookings/${bookingId}`,
        {
          method: 'PATCH',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();
      if (data.success) {
        toast.success(`Booking marked as ${status}`);
        fetchBookings();
      }
    } catch (error) {
      console.error('Error updating booking:', error);
      toast.error('Failed to update booking');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-white mb-2">
            Partner Dashboard 🚴‍♂️
          </h1>
          <p className="text-gray-400">Manage your deliveries and earnings</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/20 backdrop-blur-xl">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
                  <Package className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <p className="text-2xl text-white">{activeBookings.length}</p>
                  <p className="text-sm text-gray-400">Active</p>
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
                  <p className="text-2xl text-white">24</p>
                  <p className="text-sm text-gray-400">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/10 to-pink-500/10 border-orange-500/20 backdrop-blur-xl">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-2xl text-white">₹2,450</p>
                  <p className="text-sm text-gray-400">Today's Earnings</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20 backdrop-blur-xl">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl text-white">4.8★</p>
                  <p className="text-sm text-gray-400">Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Active Deliveries & Map */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-black/50 backdrop-blur-xl border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                  Active Delivery Route
                </CardTitle>
                <CardDescription className="text-gray-400">
                  {activeBookings.length > 0 ? 'Navigate to customer location' : 'No active deliveries'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-96 rounded-xl overflow-hidden">
                  <GPSMap
                    userLocation={{ lat: 12.9716, lng: 77.5946 }}
                    driverLocation={{ lat: 12.9916, lng: 77.6146 }}
                    showDriver={activeBookings.length > 0}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Active Bookings */}
            {activeBookings.length > 0 && (
              <Card className="bg-black/50 backdrop-blur-xl border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Active Deliveries</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {activeBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/20"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-white mb-1">
                            {booking.batteryType} • {booking.batterySize}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-gray-400">
                            <User className="w-3 h-3" />
                            {booking.userName}
                          </div>
                        </div>
                        <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                          In Progress
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                        <MapPin className="w-4 h-4" />
                        {booking.location}
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <Clock className="w-4 h-4" />
                        ETA: {booking.estimatedDeliveryTime} mins
                      </div>

                      <Button
                        onClick={() => updateBookingStatus(booking.id, 'delivered')}
                        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Mark as Delivered
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Available Bookings */}
          <div>
            <Card className="bg-black/50 backdrop-blur-xl border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Available Bookings</CardTitle>
                <CardDescription className="text-gray-400">
                  {availableBookings.length} new orders
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 max-h-[600px] overflow-y-auto">
                {loading ? (
                  <div className="text-center py-8 text-gray-400">Loading...</div>
                ) : availableBookings.length === 0 ? (
                  <div className="text-center py-8">
                    <Battery className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-400">No available bookings</p>
                    <p className="text-sm text-gray-500 mt-1">Check back soon!</p>
                  </div>
                ) : (
                  availableBookings.map((booking) => (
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
                            <User className="w-3 h-3" />
                            {booking.userName}
                          </div>
                        </div>
                        <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                          New
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                        <MapPin className="w-3 h-3" />
                        {booking.location}
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                        <Calendar className="w-3 h-3" />
                        {new Date(booking.createdAt).toLocaleString()}
                      </div>

                      <Button
                        onClick={() => acceptBooking(booking.id)}
                        className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
                        size="sm"
                      >
                        <Zap className="w-4 h-4 mr-2" />
                        Accept Booking
                      </Button>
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

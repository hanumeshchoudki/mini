import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Battery, MapPin, Calendar as CalendarIcon, Clock, Zap, Loader2 } from 'lucide-react';
import { useAuth } from '../utils/auth';
import { projectId } from '../utils/supabase/info';
import { toast } from 'sonner@2.0.3';
import { format } from 'date-fns';

interface BookingPanelProps {
  onNavigate: (page: string) => void;
}

export function BookingPanel({ onNavigate }: BookingPanelProps) {
  const { user, accessToken } = useAuth();
  const [date, setDate] = useState<Date>();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    batteryType: '',
    batterySize: '',
    deliveryTime: 'now',
    location: '',
    customTime: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please sign in to book a delivery');
      onNavigate('login');
      return;
    }

    if (!formData.batteryType || !formData.batterySize || !formData.location) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      const deliveryTime = formData.deliveryTime === 'now' 
        ? new Date().toISOString()
        : date 
          ? date.toISOString()
          : new Date().toISOString();

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8cbb7c2d/bookings`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            batteryType: formData.batteryType,
            batterySize: formData.batterySize,
            deliveryTime,
            location: formData.location,
            estimatedDeliveryTime: 30
          })
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success('Booking created successfully! 🎉');
        onNavigate('dashboard');
      } else {
        toast.error(data.error || 'Failed to create booking');
      }
    } catch (error) {
      console.error('Error creating booking:', error);
      toast.error('Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-black/60 backdrop-blur-xl border-white/10 shadow-2xl">
      <CardHeader>
        <CardTitle className="text-white text-2xl flex items-center gap-2">
          <Zap className="w-6 h-6 text-cyan-400 fill-cyan-400" />
          Book Your Battery
        </CardTitle>
        <CardDescription className="text-gray-400">
          Get charged batteries delivered to your location
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Battery Type */}
          <div className="space-y-2">
            <Label htmlFor="batteryType" className="text-gray-300">
              Battery Type
            </Label>
            <Select 
              value={formData.batteryType} 
              onValueChange={(value) => setFormData({ ...formData, batteryType: value })}
            >
              <SelectTrigger className="bg-white/5 border-white/10 text-white">
                <SelectValue placeholder="Select battery type" />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-white/10">
                <SelectItem value="lithium-ion">Lithium-ion</SelectItem>
                <SelectItem value="lead-acid">Lead-acid</SelectItem>
                <SelectItem value="nickel-metal">Nickel-metal Hydride</SelectItem>
                <SelectItem value="solid-state">Solid-state</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Battery Size */}
          <div className="space-y-2">
            <Label htmlFor="batterySize" className="text-gray-300">
              Battery Capacity
            </Label>
            <Select 
              value={formData.batterySize} 
              onValueChange={(value) => setFormData({ ...formData, batterySize: value })}
            >
              <SelectTrigger className="bg-white/5 border-white/10 text-white">
                <SelectValue placeholder="Select capacity" />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-white/10">
                <SelectItem value="2kWh">2 kWh (Small)</SelectItem>
                <SelectItem value="4kWh">4 kWh (Medium)</SelectItem>
                <SelectItem value="6kWh">6 kWh (Large)</SelectItem>
                <SelectItem value="8kWh">8 kWh (Extra Large)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Delivery Time */}
          <div className="space-y-2">
            <Label className="text-gray-300">Delivery Time</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant={formData.deliveryTime === 'now' ? 'default' : 'outline'}
                onClick={() => setFormData({ ...formData, deliveryTime: 'now' })}
                className={formData.deliveryTime === 'now' 
                  ? 'bg-cyan-500 hover:bg-cyan-600 text-white' 
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                }
              >
                <Clock className="w-4 h-4 mr-2" />
                Now
              </Button>
              
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant={formData.deliveryTime === 'scheduled' ? 'default' : 'outline'}
                    onClick={() => setFormData({ ...formData, deliveryTime: 'scheduled' })}
                    className={formData.deliveryTime === 'scheduled' 
                      ? 'bg-cyan-500 hover:bg-cyan-600 text-white' 
                      : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                    }
                  >
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    {date ? format(date, 'PP') : 'Schedule'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-gray-900 border-white/10">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date < new Date()}
                    className="text-white"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location" className="text-gray-300 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Delivery Location
            </Label>
            <Input
              id="location"
              type="text"
              placeholder="Enter your address"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-cyan-500/50"
            />
          </div>

          {/* Pricing Info */}
          <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">Estimated Price</span>
              <span className="text-cyan-400">₹249 - ₹599</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Based on battery type and delivery distance
            </p>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white py-6 relative overflow-hidden group"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Battery className="w-5 h-5 mr-2" />
                Book Now
              </>
            )}
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

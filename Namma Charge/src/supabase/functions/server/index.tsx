import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Create buckets for battery images and profile pictures
const initStorage = async () => {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketName = 'make-8cbb7c2d-namma-charge';
    const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
    
    if (!bucketExists) {
      await supabase.storage.createBucket(bucketName, { public: false });
      console.log('Storage bucket created successfully');
    }
  } catch (error) {
    console.error('Error initializing storage:', error);
  }
};

initStorage();

// Sign up endpoint
app.post('/make-server-8cbb7c2d/signup', async (c) => {
  try {
    const { email, password, name, userType } = await c.req.json();

    if (!email || !password || !name) {
      return c.json({ error: 'Email, password, and name are required' }, 400);
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, userType: userType || 'user' },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.error('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ 
      success: true, 
      user: {
        id: data.user.id,
        email: data.user.email,
        name: data.user.user_metadata.name,
        userType: data.user.user_metadata.userType
      }
    });
  } catch (error) {
    console.error('Signup error during user creation:', error);
    return c.json({ error: 'Failed to create user' }, 500);
  }
});

// Create booking endpoint
app.post('/make-server-8cbb7c2d/bookings', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const bookingData = await c.req.json();
    const bookingId = `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const booking = {
      id: bookingId,
      userId: user.id,
      userName: user.user_metadata.name,
      batteryType: bookingData.batteryType,
      batterySize: bookingData.batterySize,
      deliveryTime: bookingData.deliveryTime,
      location: bookingData.location,
      status: 'pending',
      createdAt: new Date().toISOString(),
      estimatedDeliveryTime: bookingData.estimatedDeliveryTime || 30,
      driverId: null,
      driverLocation: null
    };

    await kv.set(bookingId, booking);
    await kv.set(`user_bookings_${user.id}`, 
      [...(await kv.get(`user_bookings_${user.id}`) || []), bookingId]
    );

    console.log(`Booking created successfully: ${bookingId} for user ${user.id}`);
    return c.json({ success: true, booking });
  } catch (error) {
    console.error('Error creating booking:', error);
    return c.json({ error: 'Failed to create booking' }, 500);
  }
});

// Get user bookings
app.get('/make-server-8cbb7c2d/bookings', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const bookingIds = await kv.get(`user_bookings_${user.id}`) || [];
    const bookings = await Promise.all(
      bookingIds.map(async (id: string) => await kv.get(id))
    );

    return c.json({ success: true, bookings: bookings.filter(Boolean) });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return c.json({ error: 'Failed to fetch bookings' }, 500);
  }
});

// Update booking status (for delivery partners)
app.patch('/make-server-8cbb7c2d/bookings/:id', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const bookingId = c.req.param('id');
    const updates = await c.req.json();
    
    const booking = await kv.get(bookingId);
    if (!booking) {
      return c.json({ error: 'Booking not found' }, 404);
    }

    const updatedBooking = { ...booking, ...updates };
    await kv.set(bookingId, updatedBooking);

    console.log(`Booking updated: ${bookingId}`, updates);
    return c.json({ success: true, booking: updatedBooking });
  } catch (error) {
    console.error('Error updating booking:', error);
    return c.json({ error: 'Failed to update booking' }, 500);
  }
});

// Get available bookings for delivery partners
app.get('/make-server-8cbb7c2d/available-bookings', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    // Get all bookings with pending status
    const allBookings = await kv.getByPrefix('booking_');
    const availableBookings = allBookings
      .filter(booking => booking && booking.status === 'pending')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return c.json({ success: true, bookings: availableBookings });
  } catch (error) {
    console.error('Error fetching available bookings:', error);
    return c.json({ error: 'Failed to fetch available bookings' }, 500);
  }
});

// Accept booking (for delivery partners)
app.post('/make-server-8cbb7c2d/bookings/:id/accept', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const bookingId = c.req.param('id');
    const booking = await kv.get(bookingId);
    
    if (!booking) {
      return c.json({ error: 'Booking not found' }, 404);
    }

    if (booking.status !== 'pending') {
      return c.json({ error: 'Booking already accepted' }, 400);
    }

    const updatedBooking = {
      ...booking,
      status: 'accepted',
      driverId: user.id,
      driverName: user.user_metadata.name,
      acceptedAt: new Date().toISOString()
    };

    await kv.set(bookingId, updatedBooking);
    
    // Add to driver's active bookings
    await kv.set(`driver_bookings_${user.id}`, 
      [...(await kv.get(`driver_bookings_${user.id}`) || []), bookingId]
    );

    console.log(`Booking ${bookingId} accepted by driver ${user.id}`);
    return c.json({ success: true, booking: updatedBooking });
  } catch (error) {
    console.error('Error accepting booking:', error);
    return c.json({ error: 'Failed to accept booking' }, 500);
  }
});

// Get driver's active bookings
app.get('/make-server-8cbb7c2d/driver-bookings', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const bookingIds = await kv.get(`driver_bookings_${user.id}`) || [];
    const bookings = await Promise.all(
      bookingIds.map(async (id: string) => await kv.get(id))
    );

    return c.json({ success: true, bookings: bookings.filter(Boolean) });
  } catch (error) {
    console.error('Error fetching driver bookings:', error);
    return c.json({ error: 'Failed to fetch driver bookings' }, 500);
  }
});

Deno.serve(app.fetch);

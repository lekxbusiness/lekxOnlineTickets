-- Enable Row Level Security on all tables
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Trip" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Booking" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Ticket" ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for User table
CREATE POLICY "Users can view their own data" ON "User"
    FOR SELECT USING (auth.uid()::text = id);

CREATE POLICY "Users can update their own data" ON "User"
    FOR UPDATE USING (auth.uid()::text = id);

-- Create RLS policies for Trip table (public read access)
CREATE POLICY "Anyone can view trips" ON "Trip"
    FOR SELECT USING (true);

CREATE POLICY "Only admins can modify trips" ON "Trip"
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM "User" 
            WHERE "User".id = auth.uid()::text 
            AND "User".role = 'ADMIN'
        )
    );

-- Create RLS policies for Booking table
CREATE POLICY "Users can view their own bookings" ON "Booking"
    FOR SELECT USING (
        customer_email = auth.jwt() ->> 'email' OR
        EXISTS (
            SELECT 1 FROM "User" 
            WHERE "User".id = auth.uid()::text 
            AND "User".role = 'ADMIN'
        )
    );

CREATE POLICY "Users can create their own bookings" ON "Booking"
    FOR INSERT WITH CHECK (
        customer_email = auth.jwt() ->> 'email' OR
        EXISTS (
            SELECT 1 FROM "User" 
            WHERE "User".id = auth.uid()::text 
            AND "User".role = 'ADMIN'
        )
    );

CREATE POLICY "Users can update their own bookings" ON "Booking"
    FOR UPDATE USING (
        customer_email = auth.jwt() ->> 'email' OR
        EXISTS (
            SELECT 1 FROM "User" 
            WHERE "User".id = auth.uid()::text 
            AND "User".role = 'ADMIN'
        )
    );

-- Create RLS policies for Ticket table
CREATE POLICY "Users can view their own tickets" ON "Ticket"
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM "Booking" 
            WHERE "Booking".id = "Ticket".booking_id 
            AND "Booking".customer_email = auth.jwt() ->> 'email'
        ) OR
        EXISTS (
            SELECT 1 FROM "User" 
            WHERE "User".id = auth.uid()::text 
            AND "User".role = 'ADMIN'
        )
    );

CREATE POLICY "Admins can manage all tickets" ON "Ticket"
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM "User" 
            WHERE "User".id = auth.uid()::text 
            AND "User".role = 'ADMIN'
        )
    );

-- Create a function to handle user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public."User" (id, email, name, password, role)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'name', '', 'USER');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user registration
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

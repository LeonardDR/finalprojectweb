-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  bio TEXT,
  email VARCHAR(255),
  location VARCHAR(255),
  profile_image_url VARCHAR(500),
  banner_image_url VARCHAR(500),
  github_url VARCHAR(500),
  linkedin_url VARCHAR(500),
  twitter_url VARCHAR(500),
  portfolio_url VARCHAR(500),
  skills TEXT[] DEFAULT '{}',
  experience TEXT,
  education TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create guestbook_entries table
CREATE TABLE IF NOT EXISTS guestbook_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  visitor_name VARCHAR(255) NOT NULL,
  visitor_email VARCHAR(255),
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index on profile_id for faster queries
CREATE INDEX IF NOT EXISTS idx_guestbook_profile_id ON guestbook_entries(profile_id);
CREATE INDEX IF NOT EXISTS idx_guestbook_created_at ON guestbook_entries(created_at DESC);

-- Insert default profile (replace with your actual info)
INSERT INTO profiles (name, title, bio, email, location)
VALUES (
  'Leonard Dr.',
  'Full Stack Developer & Educator',
  'Building modern web applications with passion for clean code and user experience. Welcome to my portfolio!',
  'hello@leonarddr.com',
  'Your Location'
) ON CONFLICT DO NOTHING;

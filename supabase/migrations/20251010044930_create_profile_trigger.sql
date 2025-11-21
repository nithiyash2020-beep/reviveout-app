/*
  # Create automatic profile creation trigger

  1. Changes
    - Creates a trigger function that automatically creates a user profile when a new user signs up
    - The trigger ensures every authenticated user has a corresponding profile in the user_profiles table
    
  2. Security
    - Function runs with SECURITY DEFINER to allow profile creation
    - Only creates profiles for new auth.users entries
*/

-- Create function to automatically create user profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, created_at, updated_at)
  VALUES (
    NEW.id,
    NEW.email,
    NOW(),
    NOW()
  );
  RETURN NEW;
END;
$$;

-- Drop trigger if exists and recreate
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

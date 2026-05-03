-- Seeding Test Users
-- This script creates 3 users: an Admin, a Professional, and a regular User.
-- The password for all three users is: password123

DO $$
DECLARE
  admin_id UUID := gen_random_uuid();
  prof_id UUID := gen_random_uuid();
  user_id UUID := gen_random_uuid();
BEGIN
  -- 1. Create Administrator
  INSERT INTO auth.users (
    id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at
  ) VALUES (
    admin_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'admin@test.com', crypt('password123', gen_salt('bf')), NOW(), '{"provider":"email","providers":["email"]}', '{"name":"Admin Test"}', NOW(), NOW()
  );

  -- The trigger automatically creates a profile with role='user'. We must update it to 'admin'.
  UPDATE public.profiles SET role = 'admin' WHERE id = admin_id;

  -- 2. Create Professional
  INSERT INTO auth.users (
    id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at
  ) VALUES (
    prof_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'pro@test.com', crypt('password123', gen_salt('bf')), NOW(), '{"provider":"email","providers":["email"]}', '{"name":"Professional Test"}', NOW(), NOW()
  );

  -- Update role to 'professional'
  UPDATE public.profiles SET role = 'professional' WHERE id = prof_id;

  -- 3. Create Regular User
  INSERT INTO auth.users (
    id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at
  ) VALUES (
    user_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'user@test.com', crypt('password123', gen_salt('bf')), NOW(), '{"provider":"email","providers":["email"]}', '{"name":"User Test"}', NOW(), NOW()
  );

  -- The trigger handles creating the 'user' role profile automatically.
END $$;


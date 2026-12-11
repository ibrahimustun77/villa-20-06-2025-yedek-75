-- Supabase Dashboard > SQL Editor'de BİR KEZ çalıştırın.
-- Admin paneline giriş yaptığınız e-postayı admin_users tablosuna ekler.
-- SQL Editor RLS kurallarına takılmaz, bu yüzden 403 hatası almazsınız.
--
-- 1) Aşağıdaki 'BURAYA_EPOSTA' yazan yeri giriş e-postanızla değiştirin.
-- 2) Çalıştırın. Sonuçta e-postanız listeleniyorsa işlem tamam.

INSERT INTO public.admin_users (email, username, password_hash)
SELECT u.email, split_part(u.email, '@', 1), 'auth-managed'
FROM auth.users u
WHERE lower(u.email) = lower('BURAYA_EPOSTA')
ON CONFLICT (email) DO NOTHING;

-- Kontrol: e-posta hem auth.users'ta hem admin_users'ta görünmeli
SELECT a.email, a.username, (u.id IS NOT NULL) AS auth_hesabi_var
FROM public.admin_users a
LEFT JOIN auth.users u ON lower(u.email) = lower(a.email);

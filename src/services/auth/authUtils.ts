
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// Helper function to get current session with error handling
export const getCurrentSession = async () => {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      console.error("Error getting session:", error);
      return null;
    }
    return data.session;
  } catch (error) {
    console.error("Exception in getCurrentSession:", error);
    return null;
  }
};

// Helper function to ensure a valid session exists
export const ensureSession = async () => {
  const session = await getCurrentSession();
  
  if (!session) {
    try {
      // Check if there's a cached admin login in localStorage
      const adminAuth = localStorage.getItem('adminAuth');
      
      if (adminAuth === 'true') {
        console.log("Found cached admin login but no active session");
        // Clear invalid auth state to prevent loops
        cleanupAuthState();
        
        // Redirect to login page since we need a fresh login
        toast.error("Oturum süresi doldu. Lütfen tekrar giriş yapın.");
        setTimeout(() => {
          window.location.href = '/admin';
        }, 1500);
        return null;
      }
      
      console.log("No active session found and no admin login");
      return null;
    } catch (error) {
      console.error("Exception in ensureSession:", error);
      return null;
    }
  }
  
  return session;
};

// Helper to clean up auth state (useful when logging out)
export const cleanupAuthState = () => {
  // Remove standard auth tokens
  localStorage.removeItem('supabase.auth.token');
  localStorage.removeItem('adminAuth');
  
  // Remove all Supabase auth keys from localStorage
  Object.keys(localStorage).forEach((key) => {
    if (key.startsWith('supabase.auth.') || key.includes('sb-')) {
      localStorage.removeItem(key);
    }
  });
  
  // Remove from sessionStorage if in use
  Object.keys(sessionStorage || {}).forEach((key) => {
    if (key.startsWith('supabase.auth.') || key.includes('sb-')) {
      sessionStorage.removeItem(key);
    }
  });
};

// Checks whether the signed-in user has admin rights (email listed in admin_users).
// It only checks: RLS lets admins alone write to admin_users, so admins are added
// from the Supabase SQL Editor (see supabase/manual/add_admin_user.sql), not from here.
export const ensureAdminUserExists = async (email: string) => {
  try {
    const { data: isAdmin, error } = await supabase.rpc('is_admin_user');

    if (error) {
      console.error("Error checking admin rights:", error);
      return false;
    }

    if (!isAdmin) {
      console.warn(`${email} is not listed in admin_users; admin changes will be rejected`);
      return false;
    }

    return true;
  } catch (err) {
    console.error("Exception in ensureAdminUserExists:", err);
    return false;
  }
};

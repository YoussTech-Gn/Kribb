import { useSupabase } from "@/lib/useSupabase";
import { useUser } from "@clerk/expo";
import { useEffect } from "react";
import { setIsAdmin } from "../store/slices/userSlice";
import { useAppDispatch } from "./useStore";

/**
 * this function will sync user from clerk to supabase
 * - if user is not in supabase, it will insert new user
 * - if user is in supabase, it will update user
 * - it will also set isAdmin in redux store
 * - we use useffect hook to sync user on every render
 * - we use useAppDispatch hook to dispatch actions
 * - we use useSupabase hook to get supabase client
 */
export const userSync = () => {
  const { user } = useUser();
  const dispatch = useAppDispatch();
  const authSupabase = useSupabase();

  useEffect(() => {
    if (!user) return;
    syncUser();
  }, [user]);

  const syncUser = async () => {
    const { data } = await authSupabase
      .from("users")
      .select("clerk_id , is_admin")
      .eq("clerk_id", user!.id)
      .single();

    if (data) {
      setIsAdmin(data.is_admin ?? false);
      return;
    }
    const { data: newUser } = await authSupabase
      .from("users")
      .insert({
        clerk_id: user!.id,
        email: user?.emailAddresses[0].emailAddress,
        first_name: user?.firstName,
        last_name: user?.lastName,
        avartar_url: user?.imageUrl,
      })
      .select("is_admin")
      .single();
    if (newUser) {
      setIsAdmin(newUser.is_admin ?? false);
    }
  };
};

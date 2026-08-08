import { createClient } from "@supabase/supabase-js";

export { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = process.env
  .EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY as string;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error("Missing Supabase URL or Anon Key");
}
/**
 * This client is used for public access to the database
 * for example, data that is public like product list, images, categories, etc.
 * it's doesn't use auth token for access, so it's safe to use for public data
 */
export const pubClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

type AccessTokenFn = () => Promise<string | null>;

/**
 * This client is used for private access to the database
 * for example, data that is private like user data, etc.
 * it's use auth token for access, so it's safe to use for private data
 * it's for user/client side data access
 */
export const createClerkSupabaseClient = (getToken: AccessTokenFn) => {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    async accessToken() {
      return getToken();
    },
  });
};

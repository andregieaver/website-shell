import { cookies } from 'next/headers';
import { createServerClient } from '@repo/db';

export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient({
    getAll() {
      return cookieStore.getAll();
    },
    setAll(cookiesToSet) {
      for (const { name, value, options } of cookiesToSet) {
        cookieStore.set(name, value, options);
      }
    },
  });
}

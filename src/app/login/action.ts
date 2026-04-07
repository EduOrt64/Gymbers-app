'use server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'




export async function login(formData: FormData) {
  const supabase = await createClient()

 
  const { data, error } = await supabase.auth.signInWithOtp({
  email: formData.get('email') as string,
  options: {
    shouldCreateUser: false,  
     emailRedirectTo: 'http://localhost:3000/dashboard',
  },
})

  if (error) {
    return { success: false, message: 'Please enter a valid email'}
  }

  return { success: true, message: 'Magic link sent! Check your email.' }
}

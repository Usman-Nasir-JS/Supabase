'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function Page() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  
  const router = useRouter()
  const supabase = createClient()

  const handleSignup = async () => {

    setLoading(true)
    
    const { error } = await supabase.auth.signUp({ email, password })
    
    setLoading(false)
    
    if (error) alert(error.message)
    
    else alert('Signup successful! Check your email.')
  
  }

  const handleLogin = async () => {

    setLoading(true)
  
    const { error } = await supabase.auth.signInWithPassword({ email, password })
  
    setLoading(false)
  
    if (error) {
      alert(error.message)
    } 
    else {
      window.location.href = '/'  // ← bas yeh change karo, router.push ki jagah
    }
  
  }

  const handleGoogleLogin = async () => {
  
    await supabase.auth.signInWithOAuth({ 
      
      provider: 'google',
    
      options: {
        redirectTo: `${window.location.origin}/auth/callback`  // ← yeh add karo
      }
  
    })

  }

  return (
    
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      
      <div className="w-full max-w-sm space-y-6 bg-neutral-900 p-6 rounded-2xl shadow-2xl border border-neutral-800">
    
        <div className="text-center">
          
          <h1 className="text-2xl font-bold text-white tracking-tight">Welcome Back</h1>
          
          <p className="mt-1.5 text-xs text-neutral-400">Please enter your details to continue</p>
        
        </div>

        <div className="space-y-3.5">
      
          <div>
          
            <label className="block text-xs font-medium text-neutral-300 mb-1">Email Address</label>
        
            <input className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3.5 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#3aca89] focus:border-transparent transition duration-200" type="email" placeholder="name@example.com" onChange={(e) => setEmail(e.target.value)} />
          
          </div>
    
          <div>
            
            <label className="block text-xs font-medium text-neutral-300 mb-1">Password</label>
            
            <input className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3.5 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#3aca89] focus:border-transparent transition duration-200" type="password" placeholder="••••••••" onChange={(e) => setPassword(e.target.value)} />
          
          </div>
    
        </div>

        <div className="space-y-2.5 pt-1">
      
          <button onClick={handleLogin} disabled={loading} className="w-full bg-[#3aca89] hover:bg-[#1fb06f] text-white font-medium py-2 px-4 rounded-lg text-sm transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md">
        
            {loading ? 'Please wait...' : 'Sign In'}
      
          </button>

          <button  onClick={handleSignup}  disabled={loading}  className="w-full bg-transparent hover:bg-neutral-800 text-neutral-300 font-medium py-2 px-4 border border-neutral-700 rounded-lg text-sm transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? 'Please wait...' : 'Create Account'}
          </button>
    
        </div>

        <div className="relative flex py-1 items-center">
          
          <div className="grow border-t border-neutral-800"></div>
        
          <span className="shrink mx-3 text-neutral-500 text-xs font-normal">or</span>
      
          <div className="grow border-t border-neutral-800"></div>
    
        </div>

        <div>
          
          <button onClick={handleGoogleLogin} className="w-full flex items-center justify-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white font-medium py-2 px-4 border border-neutral-700 rounded-lg text-sm transition duration-200 shadow-md">
            
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5.04c1.67 0 3.17.58 4.35 1.71l3.25-3.25C17.64 1.54 15.01 1 12 1 7.37 1 3.4 3.65 1.45 7.51l3.8 2.95C6.16 7.35 8.87 5.04 12 5.04z"/>
              <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.73 2.89c2.18-2.01 3.7-4.99 3.7-8.62z"/>
              <path fill="#FBBC05" d="M5.25 14.56c-.24-.73-.38-1.51-.38-2.31s.14-1.58.38-2.31L1.45 7.51C.52 9.36 0 11.43 0 13.64s.52 4.28 1.45 6.13l3.8-2.95z"/>
              <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.73-2.89c-1.04.7-2.37 1.12-4.23 1.12-3.13 0-5.84-2.31-6.75-5.42l-3.8 2.95C3.4 20.35 7.37 23 12 23z"/>
            </svg>    
        
            Continue with Google
          </button>
        
        </div>

      </div>
    
    </div>

  )
  
}

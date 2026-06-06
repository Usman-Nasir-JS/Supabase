'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { createClient } from '@/lib/supabase/client'
import LogoutButton from '@/components/LogoutButton'

export default function Navbar() {

  const [user, setUser] = useState<any>(null)

  useEffect(() => {

    const supabase = createClient()

    const getUser = async () => {

      const { data } = await supabase.auth.getUser()

      setUser(data.user)
    }

    getUser()

  }, [])

  return (

    <nav className="w-full bg-neutral-900 border-b border-neutral-800 sticky top-0 z-50">
    
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    
        <div className="flex justify-between items-center h-16">
          
          <div className="shrink-0">
    
            <Link href="/" className="text-lg font-bold text-white tracking-tight hover:opacity-90 transition">
              Madicien <span className="text-[#3aca89]">Software</span>
            </Link>
    
          </div>

          <div className="flex items-center gap-6">

            <div className="flex items-center gap-4">
    
              {user ? (
    
                <div className="hidden md:flex flex-col text-right">
                
                  <span className="text-[10px] text-neutral-500 font-medium uppercase tracking-wider">Logged In As</span>
                  <span className="text-xs text-neutral-300 font-medium max-w-45 truncate">{user.email}</span>
                
                </div>
              
              ) : (
                <span className="text-xs text-neutral-500 animate-pulse hidden md:inline">Loading...</span>
              )}
              
              <span className="h-4 w-px bg-neutral-800 hidden sm:block"></span>

              <Link href="/history" className="w-full sm:w-auto text-sm font-medium text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/10 px-6 py-2 border border-yellow-500/20 hover:border-yellow-500/40 rounded-lg transition duration-200 text-center">
                Delete History
              </Link>
              
              <div className="scale-90 origin-right">
                <LogoutButton />
              </div>
            
            </div>

          </div>

        </div>

      </div>
    
    </nav>
  
  )

}

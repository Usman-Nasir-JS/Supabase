'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LogoutButton() {

  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {

    await supabase.auth.signOut()

    router.push('/auth')

    router.refresh()
    
  }

  return (

    <div className="text-center w-full">
      
      <button onClick={handleLogout} className="w-full sm:w-auto text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 px-6 py-2.5 border border-red-500/20 hover:border-red-500/40 rounded-lg transition duration-200 cursor-pointer">
        Logout Account
      </button>

    </div>
  
  )

}

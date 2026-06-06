'use client'

import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import { useState, useEffect } from 'react'

import { createClient } from '@/lib/supabase/client'
import { useSearchParams, useRouter } from 'next/navigation'


function DashboardContent() {

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)

  const searchParams = useSearchParams()
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {

    const id = searchParams.get('id')
    const cardName = searchParams.get('name')
    const cardDesc = searchParams.get('description')

    if (id && cardName && cardDesc) {
      setEditId(id)
      setName(cardName)
      setDescription(cardDesc)
    }

  }, [searchParams])

  const handleAddCard = async () => {

    if (!name.trim() || !description.trim()) {
      alert('Please fill in both fields')
      return
    }

    setLoading(true)

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) { setLoading(false); return }

    const { error } = await supabase
      .from('cards')
      .insert([{ name, description, user_id: user.id }])

    setLoading(false)

    if (error) {
      alert('Error: ' + error.message)
    } 
    else {
      window.location.href = '/'
    }

  }

  const handleUpdateCard = async () => {

    if (!name.trim() || !description.trim()) {

      alert('Please fill in both fields')
      return

    }

    setLoading(true)

    const { error } = await supabase

      .from('cards')
      .update({ 
        name, 
        description,
        created_at: new Date().toISOString()  // ← date update — sab se upar aayega
      })
      .eq('id', editId)

    setLoading(false)

    if (error) {
      alert('Error: ' + error.message)
    } 
    else {
      window.location.href = '/'
    }

  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen w-full flex items-center justify-center bg-neutral-950 px-4 sm:px-6 lg:px-8">
      
        <div className="w-full max-w-sm space-y-6 bg-neutral-900 p-6 rounded-2xl shadow-2xl border border-neutral-800">
    
          <div className="text-center">
            
            <h2 className="text-2xl font-bold text-white tracking-tight">
              {editId ? 'Update Card' : 'Add New Card'}
            </h2>
            
            <p className="mt-1.5 text-xs text-neutral-400">
              {editId ? 'Modify your card details below' : 'Fill in the information to create a card'}
            </p>
          
          </div>

          <div className="space-y-4">
            
            <div>
            
              <label className="block text-xs font-medium text-neutral-300 mb-1">Name</label>
            
              <input className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3.5 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#3aca89] focus:border-transparent transition duration-200" type="text" placeholder="Enter item name" value={name} onChange={(e) => setName(e.target.value)} />
            
            </div>

            <div>
              
              <label className="block text-xs font-medium text-neutral-300 mb-1">Description</label>
              
              <textarea className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3.5 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#3aca89] focus:border-transparent transition duration-200 h-40 resize-none" placeholder="Write a brief description..." value={description} onChange={(e) => setDescription(e.target.value)} />
      
            </div>
    
          </div>

          <div className="space-y-2.5 pt-1">
      
            <button onClick={editId ? handleUpdateCard : handleAddCard} disabled={loading} className="w-full bg-[#3aca89] hover:bg-[#2baf73] text-neutral-950 font-semibold py-2 px-4 rounded-lg text-sm transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-[#3aca89]/10">

              {loading ? 'Please wait...' : editId ? 'Update Card' : 'Add Card'}
      
            </button>

            {editId && (
              <button onClick={() => router.push('/')} className="w-full bg-transparent hover:bg-neutral-800 text-neutral-400 hover:text-white font-medium py-2 px-4 border border-neutral-700 rounded-lg text-sm transition duration-200">
                Cancel
              </button>
            )}
          
          </div>

        </div>
      
      </div>
    
    </>
  )

}

export default function Page() {
  
  return (
  
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <DashboardContent />
    </Suspense>
  
  )

}

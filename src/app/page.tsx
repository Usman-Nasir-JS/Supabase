'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import EditButton from '@/components/EditButton'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

type Card = {
  id: string
  name: string
  description: string
  created_at: string
}

const PAGE_SIZE = 5


export default function Home() {

  const [cards, setCards] = useState<Card[]>([])
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchLoading, setSearchLoading] = useState(false)

  const supabase = createClient()

  useEffect(() => {
    fetchCards(PAGE_SIZE)
  }, [])

  const fetchCards = async (limit: number) => {
 
    setLoading(true)
 
    const { data: { user } } = await supabase.auth.getUser()
 
    if (!user) return

    const { count } = await supabase
      .from('cards')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)

    setTotalCount(count || 0)

    const { data, error } = await supabase
      .from('cards')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (!error && data) setCards(data)
 
    setLoading(false)
  
  }

  const handleSearch = async (query: string) => {
  
    setSearchQuery(query)

    if (!query.trim()) {
      fetchCards(visibleCount)
      return
    }

    setSearchLoading(true)
  
    const { data: { user } } = await supabase.auth.getUser()
  
    if (!user) return

    const { data, error } = await supabase
      .from('cards')
      .select('*')
      .eq('user_id', user.id)
      .ilike('name', `%${query}%`)  // database se search — sare cards mein
      .order('created_at', { ascending: false })

    if (!error && data) setCards(data)
  
    setSearchLoading(false)
  
  }

  const handleShowMore = async () => {
  
    const newCount = visibleCount + PAGE_SIZE
  
    setVisibleCount(newCount)
  
    await fetchCards(newCount)
  }

  return (
    <>
      <Navbar />
  
      <div className="min-h-screen w-full bg-neutral-950 text-white px-4 py-8 sm:px-6 lg:px-8 flex flex-col items-center">
    
        <div className="w-full max-w-xl space-y-6 bg-neutral-900 p-6 rounded-2xl shadow-2xl border border-neutral-800">
      
          <div className="flex justify-between items-center border-b border-neutral-800 pb-4">
              
            <div>
              
              <h2 className="text-2xl font-bold text-white tracking-tight">Your Cards</h2>
              
              <p className="text-xs text-neutral-400 mt-0.5">Manage and view your saved items</p>
              
            </div>
              
            <Link href="/dashboard" className="bg-[#3aca89] hover:bg-[#2baf73] text-neutral-950 font-semibold px-4 py-2 rounded-lg text-xs transition duration-200 shadow-md shadow-[#3aca89]/10">
              + Add New Card
            </Link>
      
          </div>

          <div className="relative">
            
            <input type="text" placeholder="Search cards by name..." value={searchQuery} onChange={(e) => handleSearch(e.target.value)} className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#3aca89] focus:border-transparent transition duration-200" />

          </div>

          {loading || searchLoading ? (
            
            <div className="text-center py-8">
            
              <p className="text-neutral-400 text-sm animate-pulse">Loading cards...!</p>
            
            </div>
          
          ) : cards.length === 0 ? (
            
            <div className="text-center py-8 border border-dashed border-neutral-800 rounded-xl bg-neutral-950/20">
              
              <p className="text-neutral-500 text-sm">
              
                {searchQuery ? `No card found for "${searchQuery}"` : 'No cards yet. Add your first card!'}
              
              </p>
            
            </div>
          
          ) : (
            
            <>
              <div className="flex flex-col gap-4">
                
                {cards.map((card) => (
                
                  <div key={card.id} className="border border-neutral-800 bg-neutral-950/30 rounded-xl p-4 shadow-sm hover:border-neutral-700 transition duration-200 flex flex-col justify-between">
                    
                    <div>
                    
                      <h3 className="font-semibold text-base text-neutral-100">{card.name}</h3>
                    
                      <p className="text-neutral-400 text-sm mt-1 leading-relaxed">{card.description}</p>
                    
                    </div>
                
                    <div className="flex items-center justify-between mt-4 pt-3 border-t  border-neutral-800/60">
                    
                      <span className="text-xs text-neutral-500">
                    
                        {new Date(card.created_at).toLocaleDateString()}
                    
                      </span>
                    
                      <div className="text-sm">
                    
                        <EditButton card={card} />
                    
                      </div>
                    
                    </div>
                  
                  </div>
                
                ))}
              
              </div>

              {!searchQuery && cards.length < totalCount && (
              
                <button onClick={handleShowMore} className="mt-2 w-full border border-[#3aca89] text-[#3aca89] hover:bg-[#3aca89]/10 py-2.5 rounded-lg text-sm font-medium transition duration-200">
                  Show More ({totalCount - cards.length} remaining)
                </button>
              
              )}
            </>

          )}

        </div>
      
      </div>
    
    </>
  )
  
}

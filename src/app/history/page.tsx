'use client'

import Navbar from '@/components/Navbar'
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState, useCallback } from 'react'

type Card = {
  id: string
  name: string
  description: string
  created_at: string
}

const PAGE_SIZE = 8


export default function Page() {

  const [cards, setCards] = useState<Card[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [totalCount, setTotalCount] = useState(0)

  const supabase = createClient()

  const fetchCards = useCallback(async (limit: number) => {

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

  }, [])

  useEffect(() => {
  
    const init = async () => {
  
      setLoading(true)
      await fetchCards(PAGE_SIZE)
      setLoading(false)
  
    }
  
    init()

  }, [])

  const handleShowMore = async () => {
    
    const newCount = visibleCount + PAGE_SIZE
    
    setVisibleCount(newCount)
    setLoadingMore(true)
    
    await fetchCards(newCount)
    setLoadingMore(false)
  
  }

  const handleDelete = async (id: string) => {
  
    const confirm = window.confirm('Are you sure you want to delete this card?')
  
    if (!confirm) return

    setDeletingId(id)

    const { error } = await supabase
      .from('cards')
      .delete()
      .eq('id', id)

    if (error) {
  
      alert('Error deleting: ' + error.message)
      setDeletingId(null)
  
    } 
    else {
    
      setCards(prev => prev.filter(card => card.id !== id))
      setTotalCount(prev => prev - 1)
      setDeletingId(null)
    
    }
  
  }

  return (
    <>
      <Navbar />
      
      <div className="min-h-screen w-full bg-neutral-950 text-white px-4 py-8 sm:px-6 lg:px-8 flex flex-col items-center">
  
        <div className="w-full max-w-xl space-y-6 bg-neutral-900 p-6 rounded-2xl shadow-2xl border border-neutral-800">
    
          <div className="border-b border-neutral-800 pb-4">

            <h2 className="text-2xl font-bold text-white tracking-tight">Delete History</h2>
            
            {!loading && cards.length > 0 && (
              
              <p className="text-xs text-neutral-400 mt-1">
                Showing {cards.length} of {totalCount} cards
              </p>
            
            )}
          
          </div>

          {loading ? (
            
            <div className="flex flex-col gap-4">
            
              {[...Array(3)].map((_, i) => (
            
                <div key={i} className="border border-neutral-800 bg-neutral-950/50 rounded-xl p-4 shadow-sm animate-pulse">
                
                  <div className="h-4 bg-neutral-800 rounded w-1/3 mb-3"></div>
                  <div className="h-3 bg-neutral-800 rounded w-2/3 mb-2"></div>
                  <div className="h-2 bg-neutral-800 rounded w-1/4"></div>
                
                </div>
              
              ))}
            
            </div>
          
          ) : cards.length === 0 ? (
            
            <div className="text-center py-8">
            
              <p className="text-neutral-500 text-sm">No cards found.</p>
            
            </div>
          
          ) : (
        
            <>
              <div className="flex flex-col gap-4">
          
                {cards.map((card) => (
                  
                  <div key={card.id} className="border border-neutral-800 bg-neutral-950/30 rounded-xl p-4 shadow-sm hover:border-neutral-700 transition duration-200">
                    
                    <h3 className="font-semibold text-base text-neutral-100">{card.name}</h3>
                    
                    <p className="text-neutral-400 text-sm mt-1 leading-relaxed">{card.description}</p>
              
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-neutral-800/60">
                        
                      <span className="text-xs text-neutral-500">
                        {new Date(card.created_at).toLocaleDateString()}
                      </span>
                
                      <button onClick={() => handleDelete(card.id)} disabled={deletingId === card.id} className="text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 px-3 py-1.5 rounded-lg transition duration-200 disabled:opacity-50">
                        
                        {deletingId === card.id ? 'Deleting...' : 'Delete Card'}
                        
                      </button>
                    
                    </div>
            
                  </div>
            
                ))}
        
              </div>

              {cards.length < totalCount && (

                <button onClick={handleShowMore} disabled={loadingMore} className="mt-4 w-full border border-[#3aca89] text-[#3aca89] hover:bg-[#3aca89]/10 py-2.5 rounded-lg text-sm font-medium transition duration-200 disabled:opacity-50">

                  {loadingMore ? 'Loading...' : `Show More (${totalCount - cards.length} remaining)`}
                
                </button>
              
              )}
            
            </>
          
          )}
  
        </div>

      </div>
    
    </>
  )

}

'use client'

import { useRouter } from 'next/navigation'

type Card = {
  id: string
  name: string
  description: string
  created_at: string
}

export default function EditButton({ card }: { card: Card }) {
  
  const router = useRouter()

  const handleEdit = () => {
    
    const params = new URLSearchParams({
      id: card.id,
      name: card.name,
      description: card.description,
    })
    
    router.push(`/dashboard?${params.toString()}`)
  }

  return (

    <button onClick={handleEdit} className="text-xs font-medium text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 px-3 py-1.5 border border-blue-500/20 hover:border-blue-500/40 rounded-lg transition duration-200 cursor-pointer">
      Edit Card
    </button>
  
  )

}

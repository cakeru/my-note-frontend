import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { motion } from "framer-motion"

interface AddButtonProps {
  onClick: () => void
}

export function AddButton({ onClick }: AddButtonProps) {
  return (
    <motion.div 
      layout 
      className="flex items-center justify-center w-48 h-48 aspect-square"
      style={{ width: '12rem', height: '12rem' }}
    >
      <Button
        onClick={onClick}
        className="w-full h-full rounded-none bg-[#fef08a]/50 hover:bg-[#fef08a]/80 backdrop-blur-sm border-none shadow-lg hover:shadow-xl text-gray-600 transition-all group relative overflow-hidden"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%)'
        }}
      >
        <div className="absolute bottom-0 right-0 w-6 h-6 bg-black/10"
          style={{ clipPath: 'polygon(0 0, 0 100%, 100% 0)' }}
        />
        <div className="absolute bottom-0 right-0 w-6 h-6 bg-white/30 backdrop-blur-sm"
          style={{ clipPath: 'polygon(0 0, 100% 100%, 100% 0)' }}
        />
        
        <Plus className="w-12 h-12 text-gray-700/70 group-hover:scale-110 transition-transform" />
      </Button>
    </motion.div>
  )
}

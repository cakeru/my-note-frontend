import { motion } from "framer-motion"
import { Trash2, Archive, RotateCcw } from "lucide-react"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  ContextMenuSeparator,
} from "@/components/ui/context-menu"

interface StickyNoteProps {
  id: string
  title: string
  body: string
  color: string
  rotation: number
  createdAt: string
  isActive: boolean
  onUpdate: (id: string, field: 'title' | 'body', value: string) => void
  onArchive: (id: string) => void
  onUndo: (id: string) => void
  onDelete: (id: string) => void
}

export function StickyNote({ 
  id, 
  title, 
  body, 
  color, 
  rotation, 
  createdAt, 
  isActive,
  onUpdate, 
  onArchive,
  onUndo,
  onDelete 
}: StickyNoteProps) {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <motion.div
          layout
          initial={{ scale: 0, rotate: 0 }}
          animate={{ 
            scale: 1, 
            rotate: rotation,
            opacity: isActive ? 1 : 0.6,
            filter: 'none',
          }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ 
            scale: isActive ? 1.05 : 1, 
            zIndex: 10,
            transition: { duration: 0.2 }
          }}
          drag={isActive}
          dragConstraints={{ left: -20, right: 20, top: -20, bottom: 20 }}
          className={`w-48 h-48 aspect-square ${color} shadow-xl hover:shadow-2xl transition-shadow flex flex-col relative overflow-hidden`}
          style={{
            width: '12rem',
            height: '12rem',
            clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%)'
          }}
        >
          {/* Folded Corner Effect */}
          <div 
            className="absolute bottom-0 right-0 w-6 h-6 bg-black/20"
            style={{
              clipPath: 'polygon(0 0, 0 100%, 100% 0)'
            }}
          />
          <div 
            className="absolute bottom-0 right-0 w-6 h-6 bg-white/40 backdrop-blur-sm"
            style={{
              clipPath: 'polygon(0 0, 100% 100%, 100% 0)'
            }}
          />

          {/* Content Container */}
          <div className="flex-1 flex flex-col p-4 pb-2 relative z-10">
            <input
              type="text"
              value={title}
              onChange={(e) => onUpdate(id, 'title', e.target.value)}
              className="bg-transparent border-none text-lg font-bold text-gray-800 placeholder-gray-500/50 focus:outline-none w-full mb-1"
              placeholder="Title"
              disabled={!isActive}
            />
            <textarea
              value={body}
              onChange={(e) => onUpdate(id, 'body', e.target.value)}
              className="bg-transparent border-none text-sm text-gray-700 placeholder-gray-500/50 focus:outline-none w-full flex-1 resize-none leading-relaxed"
              placeholder="Type something..."
              disabled={!isActive}
              style={{
                backgroundImage: 'linear-gradient(transparent 1.15rem, rgba(0,0,0,0.1) 1.15rem)',
                backgroundSize: '100% 1.2rem',
                lineHeight: '1.2rem',
                backgroundAttachment: 'local'
              }}
            />
            
            {/* Date Footer */}
            <div className="relative z-10 px-4 pb-2 text-[8px] text-gray-600/60 font-medium text-right">
              {new Date(createdAt).toLocaleDateString()} {new Date(createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </motion.div>
      </ContextMenuTrigger>
      
      <ContextMenuContent className="w-48">
        {isActive ? (
          <ContextMenuItem onClick={() => onArchive(id)}>
            <Archive className="w-4 h-4 mr-2" />
            Archive Note
          </ContextMenuItem>
        ) : (
          <ContextMenuItem onClick={() => onUndo(id)}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Undo Archive
          </ContextMenuItem>
        )}
        <ContextMenuSeparator />
        <ContextMenuItem 
          className="text-red-600 focus:text-red-600 focus:bg-red-50"
          onClick={() => onDelete(id)}
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Delete Note
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

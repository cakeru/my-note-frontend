import { useState, useEffect } from "react"
import { StickyNote } from "./components/StickyNote"
import { AddButton } from "./components/AddButton"
import { AnimatePresence } from "framer-motion"
import { api, type Note as ApiNote } from "./api"

interface Note extends ApiNote {
  createdAt: string; // Mapped from created_at
}

const COLORS = [
  "bg-[#fef08a]", // Yellow-200
  "bg-[#fde047]", // Yellow-300
  "bg-[#facc15]", // Yellow-400
  "bg-[#fff9c4]", // Light Yellow
  "bg-[#fff176]", // Canary
  "bg-[#ffd54f]", // Amber
]

function App() {
  const [notes, setNotes] = useState<Note[]>([])

  useEffect(() => {
    loadNotes()
  }, [])

  const loadNotes = async () => {
    try {
      const apiNotes = await api.fetchNotes()
      // Map created_at to createdAt for frontend component
      const mappedNotes = apiNotes.map(n => ({ ...n, createdAt: n.created_at }))
      // Sort: Active notes first, then by date (newest first)
      // Archived notes at the end
      mappedNotes.sort((a, b) => {
        if (a.is_active === b.is_active) {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        }
        return a.is_active ? -1 : 1
      })
      setNotes(mappedNotes)
    } catch (error) {
      console.error("Failed to load notes:", error)
    }
  }

  const addNote = async () => {
    const newNoteData = {
      title: "Untitled",
      body: "",
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * 4 - 2,
      is_active: true,
    }
    
    try {
      const createdNote = await api.createNote(newNoteData)
      const mappedNote = { ...createdNote, createdAt: createdNote.created_at }
      setNotes([mappedNote, ...notes])
    } catch (error) {
      console.error("Failed to create note:", error)
    }
  }

  const updateNote = async (id: string, field: 'title' | 'body', value: string) => {
    // Optimistic update
    setNotes(notes.map(note => 
      note.id === id ? { ...note, [field]: value } : note
    ))

    try {
      await api.updateNote(id, { [field]: value })
    } catch (error) {
      console.error("Failed to update note:", error)
    }
  }

  const archiveNote = async (id: string) => {
    // Optimistic update: Mark as inactive and move to bottom
    const updatedNotes = notes.map(note => 
      note.id === id ? { ...note, is_active: false } : note
    )
    // Re-sort
    updatedNotes.sort((a, b) => {
      if (a.is_active === b.is_active) {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
      return a.is_active ? -1 : 1
    })
    setNotes(updatedNotes)

    try {
      await api.updateNote(id, { is_active: false } as any)
    } catch (error) {
      console.error("Failed to archive note:", error)
      loadNotes()
    }
  }

  const undoArchive = async (id: string) => {
    // Optimistic update: Mark as active and move to top (or correct position)
    const updatedNotes = notes.map(note => 
      note.id === id ? { ...note, is_active: true } : note
    )
    // Re-sort
    updatedNotes.sort((a, b) => {
      if (a.is_active === b.is_active) {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
      return a.is_active ? -1 : 1
    })
    setNotes(updatedNotes)

    try {
      await api.updateNote(id, { is_active: true } as any)
    } catch (error) {
      console.error("Failed to undo archive:", error)
      loadNotes()
    }
  }

  const deleteNote = async (id: string) => {
    // Optimistic update
    setNotes(notes.filter(note => note.id !== id))

    try {
      await api.deleteNote(id)
    } catch (error) {
      console.error("Failed to delete note:", error)
      loadNotes()
    }
  }

  return (
    <div className="min-h-screen p-8 md:p-12 font-sans">
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-3 tracking-tight drop-shadow-sm">Sticky Notes</h1>
        <p className="text-gray-500 text-lg">Capture your thoughts in style.</p>
      </header>
      
      <div className="flex flex-wrap gap-10 items-center justify-center max-w-7xl mx-auto">
        {/* Add Button is always first */}
        <AddButton onClick={addNote} />

        {/* Notes List */}
        <AnimatePresence mode="popLayout">
          {notes.map((note) => (
            <StickyNote
              key={note.id}
              id={note.id}
              title={note.title}
              body={note.body}
              color={note.color}
              rotation={note.rotation}
              createdAt={note.createdAt}
              isActive={note.is_active}
              onUpdate={updateNote}
              onArchive={archiveNote}
              onUndo={undoArchive}
              onDelete={deleteNote}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App

const API_URL = 'http://localhost:8000/api/notes/';

export interface Note {
  id: string;
  title: string;
  body: string;
  color: string;
  rotation: number;
  is_active: boolean;
  created_at: string; // Backend uses snake_case
}

export const api = {
  fetchNotes: async (): Promise<Note[]> => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch notes');
    return response.json();
  },

  createNote: async (note: Omit<Note, 'id' | 'created_at'>): Promise<Note> => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(note),
    });
    if (!response.ok) throw new Error('Failed to create note');
    return response.json();
  },

  updateNote: async (id: string, note: Partial<Note>): Promise<Note> => {
    const response = await fetch(`${API_URL}${id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(note),
    });
    if (!response.ok) throw new Error('Failed to update note');
    return response.json();
  },

  deleteNote: async (id: string): Promise<void> => {
    const response = await fetch(`${API_URL}${id}/`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete note');
  },
};

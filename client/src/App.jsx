import { useEffect, useState } from "react";
import { getNotes } from "./services/noteService";
import NoteForm from "./components/NoteForm";
import NoteItem from "./components/NoteItem";
import "./App.css";
import { toast, ToastContainer } from "react-toastify";

function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);

      const response = await getNotes();
      setNotes(response.data);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="Page-layout">
      <ToastContainer position="top-right" autoClose={2000} />
      <h1>📝Notes App</h1>
      <br />
      <input className="search-box" type="text"placeholder="🔍Search Notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}/>
        <br />

      <NoteForm fetchNotes={fetchNotes} editingNote={editingNote} setEditingNote={setEditingNote}/>

      {filteredNotes.length > 0 ? (
        filteredNotes.map((note) => (
          <NoteItem
            key={note._id}
            note={note}
            fetchNotes={fetchNotes}
            setEditingNote={setEditingNote}
          />
        ))
      ) : (
        
        <div className="empty-state">
          <h2>📝 No Notes Found</h2>
          <p>Create your first note or try a different search.</p>
        </div>
      )}
      
    </div>

  );
}

export default App;

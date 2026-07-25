import { useState, useEffect } from "react";
import { createNote, updateNote } from "../services/noteService";
import "./NoteForm.css";
import { toast } from "react-toastify";

function NoteForm({ fetchNotes, editingNote,setEditingNote }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setDescription(editingNote.description);
    }
  }, [editingNote]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingNote) {
        await updateNote(editingNote._id, {
          title,
          description,
        });

        toast.success("Note Updated Successfully");
        setEditingNote(null);

      } else {
        await createNote({
          title,
          description,
        });

        toast.success("Note Added  Successfully");
      }

      fetchNotes();

      
      setTitle("");
      setDescription("");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="Form">
      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Enter Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button type="submit">
        {editingNote ? "Update Note" : "Add Note"}
      </button>

      {editingNote && (
        <button className="cancel-btn" type="button" onClick={() => {
            setEditingNote(null);
            setTitle("");
            setDescription("");
          }}> Cancel
        </button>
      )}
    </form>
  );
}

export default NoteForm;
import { deleteNote } from "../services/noteService";
import "./NoteItem.css";
import { toast } from "react-toastify";

function NoteItem({ note, fetchNotes, setEditingNote }) {

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

  if (!confirmDelete) return;
    try {
      await deleteNote(note._id);
      toast.success("Note Deleted Successfully");
      fetchNotes();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="note-card"
      style={{
        border: "1px solid black",
        padding: "15px",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>{note.title}</h3>

      <p>{note.description}</p>

      <button className="edit-btn" onClick={() => setEditingNote(note)}>Edit</button>

      <button className="delete-btn"
        onClick={handleDelete}
        style={{ marginLeft: "10px" }}
      >
        Delete
      </button>
    </div>
  );
}

export default NoteItem;
export default function NoteList({ notes }) {
  return (
    <div>
      <h2>Notes</h2>
      {notes.map(n => (
        <div key={n.id} className="note">
          {n.text}
        </div>
      ))}
    </div>
  );
}
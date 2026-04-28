import { useState } from "react";

export default function NoteForm({ onAdd, onSummarize }) {
  const [text, setText] = useState("");

  return (
    <div>
      <textarea
        placeholder="Write your note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <br />
      <button onClick={() => onAdd(text)}>Save</button>
      <button onClick={() => onSummarize(text)}>Summarize</button>
    </div>
  );
}
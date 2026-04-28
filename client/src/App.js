import { useEffect, useState } from "react";
import API from "./api/api";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import SummaryBox from "./components/SummaryBox";

function App() {
  const [notes, setNotes] = useState([]);
  const [summary, setSummary] = useState("");

  const fetchNotes = async () => {
    const res = await API.get("/notes");
    setNotes(res.data);
  };

  const addNote = async (text) => {
    await API.post("/notes", { text });
    fetchNotes();
  };

  const summarize = async (text) => {
    const res = await API.post("/summarize", { text });
    setSummary(res.data.summary);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="container">
      <h1>AI Notes App</h1>

      <NoteForm onAdd={addNote} onSummarize={summarize} />
      <SummaryBox summary={summary} />
      <NoteList notes={notes} />
    </div>
  );
}

export default App;

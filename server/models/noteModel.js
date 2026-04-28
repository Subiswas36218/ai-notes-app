let notes = [];

export const getAllNotes = () => notes;

export const addNote = (text) => {
  const note = {
    id: Date.now(),
    text
  };
  notes.push(note);
  return note;
};

export const removeNote = (id) => {
  notes = notes.filter(n => n.id != id);
};
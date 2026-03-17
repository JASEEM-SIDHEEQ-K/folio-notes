import { useState, useEffect } from "react";
import { genId, now } from "../utils";
import { loadStorage, saveStorage } from "../utils/storage";

const STORAGE_KEY = "notes_v2";

export function useNotes() {
  const [notes, setNotes] = useState(() => loadStorage(STORAGE_KEY, []));

  useEffect(() => {
    saveStorage(STORAGE_KEY, notes);
  }, [notes]);

  const createNote = ({ title, content, color, tags }) => {
    const n = {
      id: genId(),
      title,
      content,
      color,
      tags,
      pinned: false,
      archived: false,
      createdAt: now(),
      updatedAt: now(),
    };
    setNotes((prev) => [n, ...prev]);
  };

  const updateNote = (id, { title, content, color, tags }) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, title, content, color, tags, updatedAt: now() } : n
      )
    );
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const deleteMany = (ids) => {
    setNotes((prev) => prev.filter((n) => !ids.has(n.id)));
  };

  const togglePin = (id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned, updatedAt: now() } : n))
    );
  };

  const toggleArchive = (id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, archived: !n.archived, updatedAt: now() } : n))
    );
  };

  const archiveMany = (ids) => {
    setNotes((prev) =>
      prev.map((n) => (ids.has(n.id) ? { ...n, archived: true, updatedAt: now() } : n))
    );
  };

  return {
    notes,
    createNote,
    updateNote,
    deleteNote,
    deleteMany,
    togglePin,
    toggleArchive,
    archiveMany,
  };
}

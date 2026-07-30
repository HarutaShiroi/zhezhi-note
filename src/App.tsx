import { useState } from "react";
import type { NoteItem } from "./types";
// import { invoke } from "@tauri-apps/api/core";
import "./App.css";

function App() {
  // 引入状态管理，用于管理笔记列表
  const [notes, setNotes] = useState<NoteItem[]>([]);
  // 引入状态管理，用于管理当前选中的笔记ID
  const [activeNoteId, setActiveNoteId] = useState<string>("");
  // 当前选中的笔记
  const activeNote = notes.find((note) => note.id === activeNoteId);
  // 初始笔记列表
  const initialNotes: NoteItem[] = [
    {
      id: "1",
      title: "第一条便笺",
      content: "这里是第一条便笺内容",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
    {
      id: "2",
      title: "编辑器计划",
      content: "后续支持代码块、图片和手写涂鸦。",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
  ];

  return <main className="container"></main>;
}

export default App;

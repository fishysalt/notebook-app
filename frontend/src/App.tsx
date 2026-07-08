import { useState, useEffect } from 'react'
import { createNote, deleteNote, getNotes } from './storage/note-store.ts'
import type { Note } from './storage/note-store.ts'
import { invokeSummarize } from './tools/llm-summarize.ts'

export default function App() {
  const [notes, setNotes] = useState<Note[]>([])
  const [inputText, setInputText] = useState("")
  const [summary, setSummary] = useState("")
  const [errMsg, setErrMsg] = useState("")

  // 页面加载读取存储
  useEffect(() => {
    loadNotes()
  }, [])

  async function loadNotes() {
    const list = await getNotes()
    setNotes(list)
  }

  async function handleSave() {
    setErrMsg("")
    try {
      await createNote(inputText)
      setInputText("")
      await loadNotes()
    } catch (e: any) {
      setErrMsg(e.message)
    }
  }

  async function handleRemove(id: number) {
    await deleteNote(id)
    await loadNotes()
  }

  async function handleSummarize() {
    setSummary("")
    const ret = await invokeSummarize(notes)
    if (ret.success) {
      setSummary(ret.summary)
    } else {
      setErrMsg(ret.error || "生成总结失败")
    }
  }

  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Mini Notes LLM Summary</h1>
      {errMsg && <p style={{ color: "red" }}>{errMsg}</p>}

      {/* 创建笔记 */}
      <div style={{ marginBottom: "1rem" }}>
        <textarea
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          placeholder="输入笔记内容..."
          style={{ width: "100%", height: "80px" }}
        />
        <button onClick={handleSave} style={{ marginTop: "0.5rem" }}>保存笔记</button>
      </div>

      {/* 笔记列表 */}
      <div>
        <h3>我的笔记</h3>
        {notes.length === 0 ? <p>暂无笔记</p> : notes.map(n => (
          <div key={n.id} style={{ border: "1px solid #ccc", padding: "0.5rem", margin: "0.3rem 0" }}>
            <span>No.{n.id}</span>
            <p>{n.content}</p>
            <button onClick={() => handleRemove(n.id)}>删除</button>
          </div>
        ))}
      </div>

      {/* 总结按钮 */}
      <button onClick={handleSummarize} style={{ margin: "1rem 0" }}>Summarize All Notes</button>

      {/* 总结结果 */}
      {summary && (
        <div style={{ border: "1px solid #222", padding: "1rem" }}>
          <h4>LLM 总结结果</h4>
          <p>{summary}</p>
        </div>
      )}
    </div>
  )
}
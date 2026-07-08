import { initRuntime } from '../runtime/anna-runtime.ts'

const STORAGE_KEY = "mini_notes_list"

export type Note = {
  id: number
  content: string
}

// 获取全部笔记
export async function getNotes(): Promise<Note[]> {
  const rt = await initRuntime()
  const raw = await rt.storage.get(STORAGE_KEY)
  if (!raw) return []
  return JSON.parse(raw)
}

// 保存笔记列表
export async function saveNotes(list: Note[]) {
  const rt = await initRuntime()
  await rt.storage.set(STORAGE_KEY, JSON.stringify(list))
}

// 新建笔记
export async function createNote(content: string) {
  if (!content.trim()) throw new Error("空内容禁止保存")
  const list = await getNotes()
  const newId = list.length === 0 ? 1 : Math.max(...list.map(n => n.id)) + 1
  list.push({ id: newId, content })
  await saveNotes(list)
  return list
}

// 删除笔记
export async function deleteNote(targetId: number) {
  const list = await getNotes()
  const filtered = list.filter(item => item.id !== targetId)
  await saveNotes(filtered)
  return filtered
}
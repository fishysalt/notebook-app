import { initRuntime } from '../runtime/anna-runtime.ts'
import { Note } from '../storage/note-store'

export async function invokeSummarize(notes: Note[]) {
  const rt = await initRuntime()
  try {
    const res = await rt.tools.invoke("mini-notes-summarizer@0.1.0", {
      notes: notes
    })
    return { success: true, summary: res.summary }
  } catch (err: any) {
    // --no-llm 模式预期报错 -32603
    if (err.code === -32603) {
      return { success: false, error: "当前使用 --no-llm 调试模式，LLM 采样已禁用，链路正常" }
    }
    return { success: false, error: String(err) }
  }
}
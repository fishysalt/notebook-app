export type AnnaRuntime = {
  connect: () => Promise<void>
  storage: {
    get: (key: string) => Promise<any>
    set: (key: string, value: any) => Promise<void>
  }
  tools: {
    invoke: (toolId: string, params: Record<string, any>) => Promise<any>
  }
}

declare global {
  interface Window {
    AnnaAppRuntime: AnnaRuntime
  }
}

let runtime: AnnaRuntime | null = null

// 必须加 export！！
export async function initRuntime(): Promise<AnnaRuntime> {
  if (runtime) return runtime
  runtime = window.AnnaAppRuntime
  await runtime.connect()
  return runtime
}
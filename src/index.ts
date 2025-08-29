import { type Context, Schema, h } from 'koishi'
import { promises as fs } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const name = 'what-to-drink-today'

export const Config: Schema<any> = Schema.object({})

function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function apply(ctx: Context) {
  ctx.command('今天喝什么').action(async () => {
    try {
      const __dirname = fileURLToPath(new URL('.', import.meta.url))
      const assetsDir = resolve(__dirname, '../assets')
      const files = await fs.readdir(assetsDir)
      const pngs = files.filter((f) => f.toLowerCase().endsWith('.png'))

      if (!pngs.length) return '没有找到图片喵~'

      shuffle(pngs)
      const pick = resolve(assetsDir, pngs[0])
      const data = await fs.readFile(pick)

      return h.image(data, 'image/png')
    } catch (_e) {
      return '读取图片出错了喵~'
    }
  })
}

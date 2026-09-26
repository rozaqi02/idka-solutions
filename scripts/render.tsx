import { PassThrough } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { AppContent } from '../src/App'

export function render(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const output = new PassThrough()
    let html = ''
    output.setEncoding('utf8')
    output.on('data', (chunk) => { html += chunk })
    output.on('end', () => resolve(html))
    output.on('error', reject)
    const stream = renderToPipeableStream(
      <StaticRouter location={url}><AppContent /></StaticRouter>,
      {
        onAllReady() { stream.pipe(output) },
        onError(error) { reject(error) },
      },
    )
  })
}

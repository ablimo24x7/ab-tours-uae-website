import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const secret = searchParams.get('secret') || ''
  const path = searchParams.get('path') || '/'

  const expected = process.env.PREVIEW_SECRET
  if (!expected || secret !== expected) {
    return new Response('Invalid preview secret', { status: 401 })
  }

  const safePath = path.startsWith('/') && !path.startsWith('//') ? path : '/'
  const draft = await draftMode()
  draft.enable()
  redirect(safePath)
}

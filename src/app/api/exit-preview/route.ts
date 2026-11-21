import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const path = searchParams.get('path') || '/'
  const safePath = path.startsWith('/') && !path.startsWith('//') ? path : '/'
  const draft = await draftMode()
  draft.disable()
  redirect(safePath)
}

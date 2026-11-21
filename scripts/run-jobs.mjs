import 'dotenv/config'

const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
const secret = process.env.CRON_SECRET || ''

async function callEndpoint(path) {
  const res = await fetch(`${baseUrl}${path}`, {
    method: 'GET',
    headers: secret ? { Authorization: `Bearer ${secret}` } : {},
  })
  const text = await res.text()
  console.log(`${path} -> ${res.status}: ${text}`)
}

await callEndpoint('/api/payload-jobs/handle-schedules')
await callEndpoint('/api/payload-jobs/run')

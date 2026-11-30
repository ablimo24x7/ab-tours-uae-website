import { adventures } from '../src/content/static/adventures'
import { b2bServices } from '../src/content/static/b2bServices'
import { blogPosts } from '../src/content/static/blogPosts'
import { dayTrips } from '../src/content/static/dayTrips'
import { destinations } from '../src/content/static/destinations'
import { emirates } from '../src/content/static/emirates'
import { guides } from '../src/content/static/guides'
import { holidayStyles } from '../src/content/static/holidayStyles'
import { packages } from '../src/content/static/packages'
import { tickets } from '../src/content/static/tickets'

const over: Array<{ field: string; len: number; max: number; value: string }> = []

const check = (field: string, val: string | undefined, max: number) => {
  if (val && val.length > max) {
    over.push({ field, len: val.length, max, value: val })
  }
}

for (const e of emirates) {
  check(`Emirate(${e.slug}).name`, e.name, 50)
  check(`Emirate(${e.slug}).tagline`, e.tagline, 90)
  check(`Emirate(${e.slug}).bestTime`, e.bestTime, 40)
  check(`Emirate(${e.slug}).gettingThere`, e.gettingThere, 40)
  check(`Emirate(${e.slug}).visaNote`, e.visaNote, 40)
  check(`Emirate(${e.slug}).transfersNote`, e.transfersNote, 40)
}

for (const d of dayTrips) {
  check(`DayTrip(${d.slug}).title`, d.title, 50)
  check(`DayTrip(${d.slug}).shortDescription`, d.shortDescription, 90)
  check(`DayTrip(${d.slug}).durationAndTransport`, d.durationAndTransport, 40)
  check(`DayTrip(${d.slug}).pickupNote`, d.pickupNote, 40)
  d.highlights.forEach((h, i) => check(`DayTrip(${d.slug}).highlights[${i}]`, h, 80))
  d.included.forEach((inc, i) => check(`DayTrip(${d.slug}).included[${i}]`, inc, 80))
}

for (const p of packages) {
  check(`Package(${p.slug}).title`, p.title, 50)
  check(`Package(${p.slug}).intro`, p.intro, 90)
  p.included.forEach((inc, i) => check(`Package(${p.slug}).included[${i}]`, inc, 80))
  p.shapedAroundYou.forEach((s, i) => check(`Package(${p.slug}).shapedAroundYou[${i}]`, s, 80))
}

for (const t of tickets) {
  check(`Ticket(${t.slug}).title`, t.title, 50)
}

for (const a of adventures) {
  check(`Adventure(${a.slug}).title`, a.title, 50)
  check(`Adventure(${a.slug}).shortDescription`, a.shortDescription, 90)
}

for (const h of holidayStyles) {
  check(`HolidayStyle(${h.slug}).title`, h.title, 50)
  check(`HolidayStyle(${h.slug}).lead`, h.lead, 90)
}

for (const d of destinations) {
  check(`Destination(${d.slug}).name`, d.name, 50)
  check(`Destination(${d.slug}).shortDescription`, d.shortDescription, 90)
}

for (const b of b2bServices) {
  check(`B2B(${b.slug}).title`, b.title, 50)
  check(`B2B(${b.slug}).shortLine`, b.shortLine, 90)
  b.whatWeHandle.forEach((w, i) => check(`B2B(${b.slug}).whatWeHandle[${i}]`, w, 80))
}

for (const g of guides) {
  check(`Guide(${g.slug}).title`, g.title, 50)
  check(`Guide(${g.slug}).intro`, g.intro, 90)
}

for (const post of blogPosts) {
  check(`BlogPost(${post.slug}).title`, post.title, 50)
  check(`BlogPost(${post.slug}).summary`, post.summary, 90)
}

console.log(`Found ${over.length} seed field(s) over limit:`)
for (const item of over) {
  console.log(`- ${item.field}: ${item.len} > ${item.max} | "${item.value}"`)
}
process.exit(0)

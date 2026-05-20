import { CalendarPlus } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { events } from '../utils/mockData'
import { formatLKR } from '../utils/currency'

export function EventsPage() {
  return (
    <section className="section-shell py-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-gold-700 dark:text-gold-300">Event creation</p>
          <h1 className="font-display text-4xl font-bold">Events and timelines</h1>
        </div>
        <Button icon={<CalendarPlus size={18} />}>Create event</Button>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {events.map((event) => (
          <article key={event.id} className="glass-panel rounded-lg p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row">
              <div>
                <p className="text-sm text-gold-700 dark:text-gold-300">{event.type}</p>
                <h2 className="mt-1 text-2xl font-bold">{event.title}</h2>
                <p className="mt-2 text-sm text-charcoal-800/65 dark:text-ivory-100/65">{event.venue} · {event.date}</p>
              </div>
              <span className="h-fit rounded-md bg-emerald-700 px-3 py-1 text-xs font-bold capitalize text-white">
                {event.status}
              </span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-md bg-white/70 p-4 dark:bg-white/5">
                <p className="text-xs text-charcoal-800/55 dark:text-ivory-100/55">Budget</p>
                <p className="font-bold">{formatLKR(event.budget)}</p>
              </div>
              <div className="rounded-md bg-white/70 p-4 dark:bg-white/5">
                <p className="text-xs text-charcoal-800/55 dark:text-ivory-100/55">Spent</p>
                <p className="font-bold">{formatLKR(event.spent)}</p>
              </div>
              <div className="rounded-md bg-white/70 p-4 dark:bg-white/5">
                <p className="text-xs text-charcoal-800/55 dark:text-ivory-100/55">Guests</p>
                <p className="font-bold">{event.guests}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

import { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import GearPicks, { GearPick } from '@/components/GearPicks'

export const metadata: Metadata = {
  title: 'Austin Pickleball Events, Tournaments & Meetups 2026 | Pickleball ATX',
  description: 'Austin-area pickleball tournaments for December 2026 through February 2027, with dates, venues and entry fees, plus recurring leagues, mixers and open play. Submit your event to be listed.',
  keywords: [
    'austin pickleball events 2026',
    'austin pickleball tournaments',
    'pickleball meetups austin texas',
    'austin pickleball open play',
    'pickleball leagues austin',
    'pickleball social events austin tx'
  ],
  alternates: {
    canonical: 'https://pickleballatx.org/events',
  },
}

// Tournament-day kit. ASINs checked 24 Oct 2026 (see components/GearPicks.tsx).
const TOURNAMENT_PICKS: GearPick[] = [
  {
    asin: 'B074P8MZW9',
    name: 'Franklin X-40 Outdoor Pickleballs',
    image: 'https://m.media-amazon.com/images/I/71ttt0pVlCL._AC_SX679_.jpg',
    label: 'Outdoor events',
    why: 'USA Pickleball approved and the official ball of the US Open. Warming up with the ball you will play with makes the first game less of an adjustment.',
  },
  {
    asin: 'B07PVPZTPH',
    name: 'Franklin X-26 Indoor Pickleballs',
    image: 'https://m.media-amazon.com/images/I/61nac98gL2L._AC_SX679_.jpg',
    label: 'Indoor events',
    why: 'The Liveball Winter Classic at Apex and the 002 Farewell at The Picklr are both indoors. Indoor balls play slower and softer, so practice with one beforehand.',
  },
  {
    asin: 'B000HEKHBQ',
    name: 'Gamma Supreme Overgrip (3-Pack)',
    image: 'https://m.media-amazon.com/images/I/51HvY8NvzvL._AC_SX679_.jpg',
    label: 'Fresh grip',
    why: 'Wrap a new overgrip the night before. A worn grip gets slicker as a long day of matches goes on, and a fresh one takes a couple of minutes to put on.',
  },
  {
    asin: 'B0CGYXLSX7',
    name: 'Selkirk Pickleball Backpack',
    image: 'https://m.media-amazon.com/images/I/815c4u3XyGL._AC_SX679_.jpg',
    label: 'Carry it all',
    why: 'Holds up to six paddles plus balls, water and a change of shirt, with a padded front pocket for keys and phone. Small enough to keep courtside.',
  },
]

export default function EventsPage() {
  return (
    <>
      <Script
        id="events-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Austin Pickleball Events, Tournaments & Meetups 2026',
            description: 'Dated Austin pickleball tournaments plus recurring leagues, mixers and open play, updated monthly.',
            url: 'https://pickleballatx.org/events',
            publisher: {
              '@type': 'Organization',
              name: 'Pickleball ATX',
              logo: {
                '@type': 'ImageObject',
                url: 'https://pickleballatx.org/logo.png',
              },
            },
          }),
        }}
      />

      <div>
        {/* Header */}
        <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
          <div className="container-custom">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Austin Pickleball Events & Tournaments
            </h1>
            <p className="text-xl text-primary-50">
              Dated tournaments for the next two months, plus leagues, mixers and open play — updated monthly
            </p>
            <p className="text-primary-100/90 text-sm mt-4">
              Last updated: November 28, 2026 · <a href="#submit" className="underline hover:text-white">Submit your event ↓</a>
            </p>
          </div>
        </section>

        <section className="container-custom py-12">
          <div className="max-w-4xl mx-auto space-y-12">

            {/* Upcoming Tournaments — dated, from organizer registration pages (checked Nov 28, 2026). Refresh monthly. */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Upcoming Tournaments: December 2026–February 2027</h2>
              <p className="text-gray-600 mb-6">Dates, venues and fees come from each event&apos;s registration page. Organizers change details, so confirm before you register. We haven&apos;t found an Austin-area tournament for January yet; if you&apos;re running one, <a href="#submit" className="text-primary-600 hover:underline">send it in</a>.</p>

              <div className="space-y-4">

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded mb-2">Dec 5</span>
                  <h3 className="text-xl font-bold text-gray-900">Grinchball 2026 Social Mixer</h3>
                  <p className="text-gray-600 mt-1"><strong>Saturday, December 5, 2026, 8 a.m.–2 p.m.</strong> · Tejas Pickleball Club, Georgetown</p>
                  <p className="text-gray-700 mt-3">
                    The Georgetown TX Pickleball Association&apos;s holiday scramble, benefiting Blue Santa of Georgetown. You register on your own: partners rotate randomly through pool play, then you get a set partner for the bracket based on how you did. Costumes encouraged, medals for the winners. Entry is $30 per person.
                  </p>
                  <p className="mt-3">
                    <a href="https://app.fluidpb.com/tournaments/grinchball-2026-social-mixer" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Register on Fluid PB →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded mb-2">Dec 11–13</span>
                  <h3 className="text-xl font-bold text-gray-900">Liveball Austin Winter Classic</h3>
                  <p className="text-gray-600 mt-1"><strong>Friday–Sunday, December 11–13, 2026</strong> · <Link href="/courts/apex-pickleball-clubs-cedar-park" className="hover:underline">Apex Pickleball Clubs, Cedar Park</Link></p>
                  <p className="text-gray-700 mt-3">
                    Three days of indoor play: mixed doubles 40+ on Friday, men&apos;s and women&apos;s doubles on Saturday, and mixed doubles plus singles on Sunday. Lunch is included. Winners in the 3.0–3.75 divisions get Apex open play or court time; higher divisions can unlock cash prizes if enough teams sign up. Entry is about $70–$85 per division, and the late-registration price applies from November 29.
                  </p>
                  <p className="mt-3">
                    <a href="https://app.fluidpb.com/tournaments/liveball-austin-winter-classic" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Register on Fluid PB →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-1 rounded mb-2">Dec 12–13</span>
                  <h3 className="text-xl font-bold text-gray-900">RacFit Winter Showdown</h3>
                  <p className="text-gray-600 mt-1"><strong>Saturday–Sunday, December 12–13, 2026</strong> · <Link href="/courts/racfit-buda" className="hover:underline">RacFit, Buda</Link></p>
                  <p className="text-gray-700 mt-3">
                    Round-robin pool play into single-elimination playoffs, with men&apos;s and women&apos;s divisions grouped by combined team DUPR. Medals for the top three in each division. Entry is $55–$60. The bracket schedule on the registration page still shows other dates, so confirm with RacFit before you plan around it.
                  </p>
                  <p className="mt-3">
                    <a href="https://app.fluidpb.com/tournaments/racfit-fall-showdown" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Register on Fluid PB →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded mb-2">Feb 26–28</span>
                  <h3 className="text-xl font-bold text-gray-900">002 Farewell Tournament</h3>
                  <p className="text-gray-600 mt-1"><strong>Friday–Sunday, February 26–28, 2027</strong> · <Link href="/courts/picklr-austin-west" className="hover:underline">The Picklr Austin West, 8201 N FM 620</Link></p>
                  <p className="text-gray-700 mt-3">
                    The last tournament from 002, which has run Austin events since 2020. Friday is men&apos;s and women&apos;s doubles for 50+ and 60+, Saturday is men&apos;s and women&apos;s doubles for 35+ and open age, and Sunday is mixed doubles. Cash payouts in every division once enough teams register. Entry is $65 through December 31, $75 in January and $85 in February ($80–$95 for 5.0+).
                  </p>
                  <p className="mt-3">
                    <a href="https://app.fluidpb.com/tournaments/002-farewell" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Register on Fluid PB →</a>
                  </p>
                </div>

              </div>
            </div>

            <GearPicks
              embedded
              title="Tournament-Day Kit"
              intro="Signed up for one of these? A few small things make a long day of matches easier."
              picks={TOURNAMENT_PICKS}
            />

            {/* Tournament series */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Tournament Series to Watch</h2>

              <div className="space-y-4">

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-primary-100 text-primary-800 text-xs font-semibold px-2 py-1 rounded mb-2">APA Tour</span>
                  <h3 className="text-xl font-bold text-gray-900">APA Tournaments at Austin Pickle Ranch</h3>
                  <p className="text-gray-600 mt-1"><strong>2026 dates: Austin Gold Cup May 2–3 · Austin Open September 19–20</strong> · Austin Pickle Ranch</p>
                  <p className="text-gray-700 mt-3">
                    The Amateur Pickleball Association, the largest amateur tour in the country, held two events at Austin Pickle Ranch this year. Both are done; watch the APA site for 2027 dates.
                  </p>
                  <p className="mt-3">
                    <a href="https://apatournaments.com" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">APA Tournaments →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded mb-2">ERA Tour</span>
                  <h3 className="text-xl font-bold text-gray-900">ERA Pickleball Tour: Austin Open</h3>
                  <p className="text-gray-600 mt-1"><strong>2026 dates: May 14–17</strong> · Austin Pickle Ranch</p>
                  <p className="text-gray-700 mt-3">
                    A multi-day sanctioned event with cash payouts in the higher skill brackets. The 2026 stop has passed; check the tour listing for next year.
                  </p>
                  <p className="mt-3">
                    <a href="https://pickleballtournaments.com/tournaments/era-pickleball-tour-austin-open" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">View on PickleballTournaments.com →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded mb-2">Apex Clubs</span>
                  <h3 className="text-xl font-bold text-gray-900">Apex Pickleball Club Tournaments</h3>
                  <p className="text-gray-600 mt-1"><strong>Monthly</strong> · Cedar Park</p>
                  <p className="text-gray-700 mt-3">
                    Apex runs tournaments on its indoor courts most months, from members-only club events to amateur opens. Its 002 Dink and Slam Pickleball Jam drew 268 players on October 24.
                  </p>
                  <p className="mt-3">
                    <a href="https://apexpbclubs.com/tournaments" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Apex Tournament Schedule →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded mb-2">Pickleland</span>
                  <h3 className="text-xl font-bold text-gray-900">Pickleland Weekly Mini Tournaments</h3>
                  <p className="text-gray-600 mt-1"><strong>Weekly</strong> · Pickleland, 21427 Martin Lane, Pflugerville</p>
                  <p className="text-gray-700 mt-3">
                    Free mini tournaments during regular open play, plus rotating bracket formats through the year. The lowest-barrier way to get competitive games in the Austin area.
                  </p>
                  <p className="mt-3">
                    <a href="https://pickleland.com/tournaments" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Pickleland Tournament Schedule →</a>
                  </p>
                </div>

              </div>
            </div>

            {/* Recurring Events */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Recurring Events & Leagues</h2>

              <div className="space-y-4">

                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900">Austin Sports & Social Club — Pickleball Leagues</h3>
                  <p className="text-gray-600 text-sm mb-3">Multiple Austin locations</p>
                  <p className="text-gray-700">
                    ASSC runs co-ed social pickleball leagues on weekday evenings across Austin. The format is
                    more social than competitive — games after work, then post-game hangouts at sponsor bars.
                    Good for players who want regular play and want to meet people, not necessarily grind ratings.
                  </p>
                  <p className="mt-3">
                    <a href="https://austinssc.com/pickleball" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">View ASSC Pickleball Leagues →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900">Eastside Paddle Club — Leagues & Mixers</h3>
                  <p className="text-gray-600 text-sm mb-3">East Austin</p>
                  <p className="text-gray-700">
                    Eastside Paddle Club offers a mix of competitive leagues, social mixers, and lessons in East
                    Austin. Ranges from beginner-friendly mixers to more competitive formats. Their leagues page has
                    the current schedule.
                  </p>
                  <p className="mt-3">
                    <a href="https://eastsidepaddleclub.com/leagues" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">View Eastside Paddle Club Leagues →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900">Pickleland Weekly Events — Mixers, DUPR Scrambles & Open Play</h3>
                  <p className="text-gray-600 text-sm mb-3">21427 Martin Lane, Pflugerville TX</p>
                  <p className="text-gray-700">
                    Pickleland runs the busiest weekly indoor schedule in the Austin area: DUPR-rated scrambles,
                    themed social nights, a Singles Mixer, an LGBTQIA+ Mixer, and daily open play on 9 climate-controlled
                    courts. If you want structured events without committing to a full league, Pickleland's drop-in
                    event calendar changes every week.
                  </p>
                  <p className="mt-3">
                    <a href="https://pickleland.com/events-tournaments" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">View Pickleland Events Calendar →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900">Austin Pickle Ranch Open Play</h3>
                  <p className="text-gray-600 text-sm mb-3">11000 Middle Fiskville Road, Austin TX</p>
                  <p className="text-gray-700">
                    Austin Pickle Ranch offers regular open play sessions across skill levels — you don't need a
                    partner or a reservation to participate. Open play is one of the best ways to meet Austin's
                    broader pickleball community and play against a variety of styles and skill levels in a
                    climate-controlled environment.
                  </p>
                  <p className="mt-3">
                    <a href="https://austinpickleranch.com/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Visit Austin Pickle Ranch →</a>
                  </p>
                </div>

              </div>
            </div>

            {/* Submit Event */}
            <div id="submit" className="bg-primary-50 border border-primary-200 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Submit Your Event</h2>
              <p className="text-gray-700 mb-4">
                Running a tournament, league, open play session, or social meetup in Austin? We review
                submissions monthly and list approved events on this page at no charge.
              </p>
              <p className="text-gray-700 mb-6">
                Include the event name, date, location, skill level, cost (if any), and a registration or
                info link. We'll reach out if we have questions.
              </p>
              <a
                href="mailto:info@pickleballatx.org?subject=Event%20Submission%20-%20Pickleball%20ATX&body=Event%20Name%3A%0ADate%3A%0ALocation%2FAddress%3A%0ASkill%20Level(s)%3A%0ACost%3A%0ARegistration%20Link%3A%0AAdditional%20Details%3A"
                className="inline-block bg-primary-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
              >
                Submit an Event →
              </a>
              <p className="text-gray-500 text-sm mt-4">
                This page is updated monthly. Send an event at least two weeks before its date to make the next update.
              </p>
            </div>

            {/* Find more */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Find More Austin Pickleball Events</h3>
              <p className="text-gray-700 mb-4">
                The best way to stay current on Austin pickleball events is to follow the venues and
                organizations directly. A few reliable sources:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>→ <a href="https://pickleballtournaments.com" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">PickleballTournaments.com</a> — national tournament search, filter by Texas/Austin</li>
                <li>→ <a href="https://apatournaments.com" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">APA Tournaments</a> — the largest amateur tour, strong Texas presence</li>
                <li>→ <a href="https://app.fluidpb.com/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">Fluid PB</a> — registration for many Central Texas tournaments, filterable by city</li>
                <li>→ <a href="https://www.meetup.com/austinssc/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">Austin Sports & Social Club on Meetup</a> — social leagues and mixers</li>
                <li>→ <Link href="/courts" className="text-primary-600 hover:underline">Austin Pickleball Courts Directory</Link> — all 29 Austin-area courts with hours and contact info</li>
              </ul>
            </div>

          </div>
        </section>
      </div>
    </>
  )
}

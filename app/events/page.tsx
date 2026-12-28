import { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import GearPicks, { GearPick } from '@/components/GearPicks'

export const metadata: Metadata = {
  title: 'Austin Pickleball Tournaments & Events 2026–27',
  description: 'Austin-area pickleball tournaments for January and February 2027, with dates, venues and entry fees, plus recurring leagues, mixers and open play. Submit your event to be listed.',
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
    why: 'The New Year Tourney at Pickleland and the 002 Farewell at The Picklr are both indoors. Indoor balls play slower and softer, so practice with one beforehand.',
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
            name: 'Austin Pickleball Events, Tournaments & Meetups 2027',
            description: 'Dated Austin pickleball tournaments plus recurring leagues, mixers and open play, updated monthly.',
            url: 'https://pickleballatx.org/events',
            dateModified: '2026-12-28',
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
              Last updated: December 28, 2026 · <a href="#submit" className="underline hover:text-white">Submit your event ↓</a>
            </p>
          </div>
        </section>

        <section className="container-custom py-12">
          <div className="max-w-4xl mx-auto space-y-12">

            {/* Upcoming Tournaments — dated, from organizer registration pages (checked Dec 28, 2026). Refresh monthly. */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Upcoming Tournaments: January–February 2027</h2>
              <p className="text-gray-600 mb-6">Dates, venues and fees come from each event&apos;s registration page, checked December 28, 2026. Organizers change details, so confirm before you register. Running an event we missed? <a href="#submit" className="text-primary-600 hover:underline">Send it in</a>.</p>

              <div className="space-y-4">

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded mb-2">Jan 9–10</span>
                  <h3 className="text-xl font-bold text-gray-900">New Year Tourney</h3>
                  <p className="text-gray-600 mt-1"><strong>Saturday–Sunday, January 9–10, 2027</strong> · <Link href="/courts/pickleland-pflugerville" className="hover:underline">Pickleland, Pflugerville</Link></p>
                  <p className="text-gray-700 mt-3">
                    Run by Liveball on Pickleland&apos;s indoor courts. Saturday is men&apos;s and women&apos;s doubles, and singles and mixed doubles are also on the schedule. The 4.0 and 4.5 doubles divisions pay cash if eight or more teams sign up. The registration page shows $50 per player for the first event and $40 for each extra one, but the flyer says prices rise to $65 after December 25, so check the total before you pay. Registration closes January 7.
                  </p>
                  <p className="mt-3">
                    <a href="https://app.fluidpb.com/tournaments/new-year-tourney" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Register on Fluid PB →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded mb-2">Jan 23–24</span>
                  <h3 className="text-xl font-bold text-gray-900">APA Austin Amateur Open</h3>
                  <p className="text-gray-600 mt-1"><strong>Saturday–Sunday, January 23–24, 2027</strong> · <Link href="/courts/austin-pickle-ranch-braker" className="hover:underline">Austin Pickle Ranch, 11000 Middle Fiskville Rd</Link></p>
                  <p className="text-gray-700 mt-3">
                    The Amateur Pickleball Association&apos;s first Austin stop of 2027, for players rated 2.5 to 5.0, split by skill and age. Gender doubles start Saturday from 8 a.m., then singles; mixed doubles is Sunday. Every team gets at least six games of round-robin play before brackets. Entry is $85 per player, including your first event, and $35 for each extra event. Registration closes January 20. Refunds come as APA credit, not cash.
                  </p>
                  <p className="mt-3">
                    <a href="https://pickleballtournaments.com/tournaments/austin-amateur-open-at-austin-pickle-ranch" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Register on PickleballTournaments.com →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-1 rounded mb-2">Jan 30</span>
                  <h3 className="text-xl font-bold text-gray-900">Baseline Winter Open</h3>
                  <p className="text-gray-600 mt-1"><strong>Saturday, January 30, 2027, from 8 a.m.</strong> · Tejas Pickleball Club, 4701 FM 3405, Georgetown</p>
                  <p className="text-gray-700 mt-3">
                    A one-day doubles event from Baseline Pickleball: women&apos;s 3.0 and 3.5+, men&apos;s 3.5 and 4.0+, with DUPR rating caps and every score sent to DUPR. It fills fast. As of December 28, three of the four divisions were full with waitlists, and women&apos;s 3.5+ still had spots. Entry is $30 per player through December 31, then $35 until registration closes January 26.
                  </p>
                  <p className="mt-3">
                    <a href="https://app.fluidpb.com/tournaments/baseline-winter-open" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Register on Fluid PB →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-pink-100 text-pink-800 text-xs font-semibold px-2 py-1 rounded mb-2">Jan 31</span>
                  <h3 className="text-xl font-bold text-gray-900">National Art Day Tournament</h3>
                  <p className="text-gray-600 mt-1"><strong>Sunday, January 31, 2027</strong> · <Link href="/courts/apex-pickleball-clubs-cedar-park" className="hover:underline">Apex Pickleball Clubs, Cedar Park</Link></p>
                  <p className="text-gray-700 mt-3">
                    Mixed doubles by combined DUPR (6.0 and 7.0 caps) on Apex&apos;s main indoor courts by the stadium seating, with 7.5 men&apos;s and women&apos;s brackets also named in the event title. Wear an artsy shirt if you like: there&apos;s a prize for the best matching team outfits. Entry is $58 per player and $35 for each extra bracket. Registration closes January 29, and there are no refunds after December 31.
                  </p>
                  <p className="mt-3">
                    <a href="https://app.fluidpb.com/tournaments/national-art-day-pickleball-tournament-6-0-7-0-mixed-and-7-5-men-s-7-5-woman-s" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Register on Fluid PB →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded mb-2">Feb 5–7</span>
                  <h3 className="text-xl font-bold text-gray-900">002 Farewell Tournament</h3>
                  <p className="text-gray-600 mt-1"><strong>Friday–Sunday, February 5–7, 2027</strong> · <Link href="/courts/picklr-austin-west" className="hover:underline">The Picklr Austin West, 8201 N FM 620</Link></p>
                  <p className="text-gray-700 mt-3">
                    The last tournament from 002, which has run Austin events since 2020. The organizers moved it up from late February, so check the dates if you saved the old ones. Friday is men&apos;s and women&apos;s doubles for 50+ and 60+, Saturday is men&apos;s and women&apos;s doubles for 35+ and open age, and Sunday is mixed doubles. Every division pays cash once four teams register. Entry is $65 through December 31, $75 through January 20 and $85 through February 3 ($80–$95 for 5.0+), plus $35 for each extra bracket.
                  </p>
                  <p className="mt-3">
                    <a href="https://app.fluidpb.com/tournaments/002-farewell" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Register on Fluid PB →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded mb-2">Feb 13</span>
                  <h3 className="text-xl font-bold text-gray-900">Sweetheart Couples Round Robin</h3>
                  <p className="text-gray-600 mt-1"><strong>Saturday, February 13, 2027, 9 a.m.–noon</strong> · PickleTex, 6827 W State Hwy 29, Georgetown</p>
                  <p className="text-gray-700 mt-3">
                    A Valentine&apos;s weekend mixed doubles round robin. You sign up as a pair, partner or friend, and play other teams in your division: beginner (2.5–2.99), intermediate (3.0–3.5) or upper intermediate/advanced (3.5–4.25). The registration page lists $30 per player, while PickleTex&apos;s flyer says $25 per couple for members and $30 for non-members, so ask PickleTex if the price matters to you. Registration closes February 11.
                  </p>
                  <p className="mt-3">
                    <a href="https://app.fluidpb.com/tournaments/sweetheart-couples-round-robing" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Register on Fluid PB →</a>
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
                  <span className="inline-block bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-1 rounded mb-2">Feb 26–28</span>
                  <h3 className="text-xl font-bold text-gray-900">Cupids Crush Pickleball Tournament</h3>
                  <p className="text-gray-600 mt-1"><strong>Friday–Sunday, February 26–28, 2027</strong> · <Link href="/courts/racfit-buda" className="hover:underline">RacFit, Buda</Link></p>
                  <p className="text-gray-700 mt-3">
                    Singles on Friday, men&apos;s, women&apos;s and open doubles on Saturday, and mixed doubles on Sunday, with age brackets inside each skill level. Skill is self-rated. Entry is $40 early, $45 from January 1 and $50 at the final deadline. Registration closes February 21.
                  </p>
                  <p className="mt-3">
                    <a href="https://pickleballtournaments.com/tournaments/cupids-crush-pickleball-tournament-1" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-semibold">Register on PickleballTournaments.com →</a>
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
                  <p className="text-gray-600 mt-1"><strong>Next: Austin Amateur Open, January 23–24, 2027</strong> · Austin Pickle Ranch</p>
                  <p className="text-gray-700 mt-3">
                    The Amateur Pickleball Association, the largest amateur tour in the country, held the Austin Gold Cup and the Austin Open at Austin Pickle Ranch in 2026. Its first Austin event of 2027 is the Amateur Open in January, listed above; watch the APA site for later dates.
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

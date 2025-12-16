export interface EventItem {
  title: string
  slug: string
  image: string
  location: string
  date: string // ISO date or readable date
  time: string
  description: string
}

export const events: EventItem[] = [
  {
    title: 'React Summit 2026',
    slug: 'react-summit-2026',
    image: '/images/event1.png',
    location: 'Amsterdam, Netherlands',
    date: '2026-06-10',
    time: '09:00 AM',
    description:
      'A large community conference focused on React, tooling, and performance patterns.',
  },
  {
    title: 'Next.js Conf 2026',
    slug: 'nextjs-conf-2026',
    image: '/images/event2.png',
    location: 'San Francisco, CA (Hybrid)',
    date: '2026-11-12',
    time: '10:00 AM',
    description:
      'Official Next.js conference with platform announcements, deep dives and workshops.',
  },
  {
    title: 'JSConf EU 2026',
    slug: 'jsconf-eu-2026',
    image: '/images/event3.png',
    location: 'Berlin, Germany',
    date: '2026-05-20',
    time: '09:30 AM',
    description:
      'Europe’s flagship JavaScript conference covering language evolution and ecosystem topics.',
  },
  {
    title: 'HackZurich 2026',
    slug: 'hackzurich-2026',
    image: '/images/event4.png',
    location: 'Zurich, Switzerland',
    date: '2026-09-25',
    time: '09:00 AM',
    description:
      'One of the world’s largest student-led hackathons with industry partners and prizes.',
  },
  {
    title: 'GraphQL Summit 2026',
    slug: 'graphql-summit-2026',
    image: '/images/event5.png',
    location: 'San Jose, CA, USA',
    date: '2026-04-15',
    time: '09:00 AM',
    description:
      'Summit focused on GraphQL best practices, scaling, and schema design.',
  },
  {
    title: 'DevRelCon London 2026',
    slug: 'devrelcon-london-2026',
    image: '/images/event6.png',
    location: 'London, UK',
    date: '2026-07-08',
    time: '10:00 AM',
    description:
      'Conference for developer relations and community building professionals.',
  },
]

export default events

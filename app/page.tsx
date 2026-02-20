import ProfileDashboard from '@/components/ProfileDashboard'

export const metadata = {
  title: 'My Portfolio - Profile & Guestbook',
  description: 'Welcome to my personal portfolio with guestbook.',
}

export default function Home() {
  return <ProfileDashboard initialProfile={null} />
}

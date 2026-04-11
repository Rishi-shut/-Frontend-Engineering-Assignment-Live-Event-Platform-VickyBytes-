import type { Metadata } from 'next';
import { events } from '@/data/events';
import EventStreamingPage from './EventStreamingPage';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return events.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const event = events.find((e) => e.id === id);
  if (!event) return { title: 'Event Not Found — StreamVerse' };
  return {
    title: `${event.title} — StreamVerse`,
    description: event.description.slice(0, 160),
    openGraph: {
      title: event.title,
      description: event.description.slice(0, 160),
      images: [event.image],
    },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const event = events.find((e) => e.id === id);
  if (!event) notFound();
  return <EventStreamingPage event={event} />;
}

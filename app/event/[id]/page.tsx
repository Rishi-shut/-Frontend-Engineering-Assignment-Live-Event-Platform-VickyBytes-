import { initialEvents } from '../../../data/events';
import EventStreamingPage from './EventStreamingPage';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const event = initialEvents.find((e) => e.id === id);
  
  if (!event) {
    return {
      title: 'Event Not Found | StreamVerse',
    };
  }

  return {
    title: `${event.isLive ? '🔴 LIVE: ' : ''}${event.title} | StreamVerse`,
    description: `Watch ${event.streamer} live on StreamVerse. ${event.description}`,
    openGraph: {
      images: [event.image],
      title: event.title,
      description: event.description,
    },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const event = initialEvents.find((e) => e.id === id);

  if (!event) {
    notFound();
  }

  return <EventStreamingPage event={event} />;
}

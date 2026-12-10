import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Edit3,
  MapPin,
  Share2,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { MediaItem, TripMemory } from '../types/memory';
import { ResolvedImage, ResolvedVideo } from './ResolvedMedia';

interface TripDetailViewProps {
  trip: TripMemory;
  placeName: string;
  onBack: () => void;
  onEdit: (trip: TripMemory) => void;
  onDelete: (trip: TripMemory) => Promise<void>;
  onToggleShare: (trip: TripMemory) => Promise<void>;
  onOpenLightbox: (items: MediaItem[], index: number, title?: string, location?: string) => void;
  readOnlySharedView?: boolean;
}

export function TripDetailView({
  trip,
  placeName,
  onBack,
  onEdit,
  onDelete,
  onToggleShare,
  onOpenLightbox,
  readOnlySharedView = false,
}: TripDetailViewProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const photos = trip.media.filter((m) => m.type === 'photo');
  const videos = trip.media.filter((m) => m.type === 'video');

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(trip);
    } finally {
      setDeleting(false);
    }
  };

  const handleShare = async () => {
    await onToggleShare(trip);
    if (!trip.isShared) {
      const shareCode = trip.shareId || trip.id.slice(0, 8);
      const url = `${window.location.origin}${window.location.pathname}?shared=${shareCode}`;
      try {
        await navigator.clipboard.writeText(url);
        setCopiedShare(true);
        window.setTimeout(() => setCopiedShare(false), 2600);
      } catch {
        setCopiedShare(true);
        window.setTimeout(() => setCopiedShare(false), 2600);
      }
    }
  };

  return (
    <article className="animate-fade-up relative z-10 pb-36">
      <div className="relative h-[78vh] min-h-[520px] w-full overflow-hidden">
        <div className="h-full w-full">
          <ResolvedImage
            src={trip.coverImage}
            alt={trip.destinationName}
            loading="eager"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/35" />

        <div className="absolute inset-0 mx-auto flex max-w-6xl flex-col justify-between px-6 sm:px-10 pt-28 pb-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-parchment transition-colors hover:text-amberGlow"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Memories
            </button>

            {!readOnlySharedView && (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleShare}
                  title={
                    trip.isShared
                      ? 'Shared publicly — click to make private again'
                      : 'Private — click to intentionally share a link'
                  }
                  className={`inline-flex items-center gap-2 rounded-full glass-pill px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    trip.isShared
                      ? 'text-amberGlow border-amberGlow/45'
                      : 'text-sand hover:text-parchment'
                  }`}
                >
                  {copiedShare ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-amberGlow" />
                      Link Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" />
                      {trip.isShared ? 'Shared' : 'Private'}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onEdit(trip)}
                  className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-parchment transition-colors hover:border-amberGlow/50 hover:text-amberGlow"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full glass-pill text-sand/80 transition-colors hover:border-red-400/50 hover:text-red-300"
                  title="Delete memory"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.24em] text-amberGlow">
              <span>{placeName}</span>
              <span className="h-1 w-1 rounded-full bg-amberGlow/60" />
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {trip.dateDisplay}
              </span>
              <span className="h-1 w-1 rounded-full bg-amberGlow/60" />
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {trip.locationName}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.06] text-parchment">
              {trip.tripName}
            </h1>

            <p className="font-serif text-xl sm:text-2xl italic font-light text-goldSoft/90">
              {trip.destinationName}
            </p>
          </div>
        </div>
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 px-6 backdrop-blur-md">
          <div className="animate-fade-up glass-surface max-w-md w-full rounded-3xl p-8 text-center space-y-5">
            <h3 className="font-serif text-3xl font-light text-parchment">
              Release this memory?
            </h3>
            <p className="text-sm font-light text-sand/85">
              &ldquo;{trip.tripName}&rdquo; and its attached photos and videos will be permanently
              removed from your journal.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="rounded-full border border-parchment/15 px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-parchment hover:border-parchment/40"
              >
                Keep It
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleDelete}
                className="rounded-full border border-red-400/50 bg-red-500/20 px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-red-200 hover:bg-red-500/30 disabled:opacity-50"
              >
                {deleting ? 'Removing…' : 'Delete Memory'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-6 sm:px-10 pt-16 space-y-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.26em] text-amberGlow">The Story</p>
            <p className="font-serif text-2xl italic font-light leading-snug text-parchment/95">
              &ldquo;{trip.shortMemory}&rdquo;
            </p>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base sm:text-lg font-light leading-[1.9] text-sand/95 whitespace-pre-line">
              {trip.description}
            </p>
          </div>
        </div>

        {trip.memories.length > 0 && (
          <div className="space-y-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-amberGlow">
                Moments Remembered
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-parchment">
                Personal Journal Entries
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {trip.memories.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="glass-surface rounded-3xl p-7 sm:p-8 space-y-4 transition-transform duration-500 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-amberGlow">
                    <span>{entry.dateLabel || `Memory 0${idx + 1}`}</span>
                    <Sparkles className="h-3.5 w-3.5 opacity-75" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-parchment">
                    {entry.title}
                  </h3>
                  <p className="text-sm sm:text-base font-light leading-relaxed text-sand/90 whitespace-pre-line">
                    {entry.story}
                  </p>
                  {entry.specialMoment && (
                    <div className="border-t border-parchment/10 pt-4">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-amberGlow/85">
                        Special Moment
                      </p>
                      <p className="mt-1 font-serif text-lg italic font-light text-goldSoft">
                        {entry.specialMoment}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {photos.length > 0 && (
          <div className="space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-amberGlow">
                  Photographs
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-parchment">
                  Moments Frozen in Light
                </h2>
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-sand/70">
                Click any photograph to view full-screen
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {photos.map((photo, idx) => (
                <figure
                  key={photo.id}
                  onClick={() =>
                    onOpenLightbox(photos, idx, trip.tripName, trip.destinationName)
                  }
                  className={`group relative cursor-zoom-in overflow-hidden rounded-[24px] border border-parchment/10 bg-midnight/60 ${
                    idx === 0 && photos.length % 2 === 1 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <ResolvedImage
                    src={photo.url}
                    alt={photo.caption || trip.destinationName}
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <p className="text-sm sm:text-base font-light text-parchment">
                      {photo.caption}
                    </p>
                    {photo.story && (
                      <p className="mt-1.5 font-serif text-base italic text-sand/85">
                        &ldquo;{photo.story}&rdquo;
                      </p>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {videos.length > 0 && (
          <div className="space-y-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-amberGlow">
                Travel Films
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-parchment">
                Living Motion
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {videos.map((video) => (
                <div
                  key={video.id}
                  className="glass-surface overflow-hidden rounded-[28px] p-4 sm:p-6 space-y-4"
                >
                  <ResolvedVideo
                    src={video.url}
                    className="aspect-video w-full rounded-2xl bg-obsidian object-cover"
                  />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-2">
                    <div>
                      <p className="text-base font-light text-parchment">{video.caption}</p>
                      {video.story && (
                        <p className="mt-1 font-serif text-base italic text-sand/85">
                          {video.story}
                        </p>
                      )}
                    </div>
                    {video.takenAt && (
                      <span className="text-[11px] uppercase tracking-[0.2em] text-amberGlow">
                        {video.takenAt}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

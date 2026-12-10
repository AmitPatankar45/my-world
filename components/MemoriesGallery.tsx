import { useMemo, useState } from 'react';
import { Feather, Plus } from 'lucide-react';
import { PlaceCollection, TripMemory } from '../types/memory';
import { TripCard3D } from './TripCard3D';

interface MemoriesGalleryProps {
  trips: TripMemory[];
  places: PlaceCollection[];
  onSelectTrip: (trip: TripMemory) => void;
  onAddMemory: () => void;
}

export function MemoriesGallery({
  trips,
  places,
  onSelectTrip,
  onAddMemory,
}: MemoriesGalleryProps) {
  const [selectedPlace, setSelectedPlace] = useState<string>('all');

  const sortedTrips = useMemo(() => {
    const filtered =
      selectedPlace === 'all'
        ? trips
        : trips.filter((t) => t.placeSlug === selectedPlace);
    return [...filtered].sort((a, b) => b.visitDate.localeCompare(a.visitDate));
  }, [trips, selectedPlace]);

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 pt-32 pb-36">
      {/* Editorial Header */}
      <div className="animate-fade-up flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-parchment/10 pb-10">
        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-amberGlow">
            My Travel Memories
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-tight text-parchment">
            Pages From the Road
          </h2>
          <p className="max-w-xl text-sm sm:text-base font-light leading-relaxed text-sand/85">
            Every trip kept like a quiet chapter—photographs, moving light, and the words I
            never wanted to forget.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddMemory}
          className="inline-flex items-center gap-2.5 self-start md:self-auto rounded-full border border-amberGlow/40 bg-amberGlow/10 px-6 py-3 text-xs uppercase tracking-[0.2em] text-parchment backdrop-blur-md transition-all hover:border-amberGlow hover:bg-amberGlow/20"
        >
          <Plus className="h-4 w-4 text-amberGlow" />
          Preserve a Memory
        </button>
      </div>

      {/* Minimal Chapter Filter */}
      <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
        <button
          type="button"
          onClick={() => setSelectedPlace('all')}
          className={`shrink-0 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-all ${
            selectedPlace === 'all'
              ? 'border border-amberGlow/60 bg-amberGlow/15 text-parchment'
              : 'border border-parchment/10 bg-midnight/40 text-sand/75 hover:border-parchment/25 hover:text-parchment'
          }`}
        >
          All Memories
        </button>
        {places.map((place) => (
          <button
            key={place.id}
            type="button"
            onClick={() => setSelectedPlace(place.slug)}
            className={`shrink-0 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-all ${
              selectedPlace === place.slug
                ? 'border border-amberGlow/60 bg-amberGlow/15 text-parchment'
                : 'border border-parchment/10 bg-midnight/40 text-sand/75 hover:border-parchment/25 hover:text-parchment'
            }`}
          >
            {place.name}
          </button>
        ))}
      </div>

      {/* Empty State */}
      {sortedTrips.length === 0 ? (
        <div className="animate-fade-up mt-16 glass-surface rounded-[28px] p-12 sm:p-16 text-center">
          <Feather className="mx-auto h-9 w-9 text-amberGlow/80" />
          <h3 className="mt-5 font-serif text-3xl font-light text-parchment">
            This chapter is waiting for its first story.
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm font-light text-sand/80">
            Add photographs, videos, or an older memory from years past to keep this place alive.
          </p>
          <button
            type="button"
            onClick={onAddMemory}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-amberGlow/50 bg-amberGlow/15 px-7 py-3 text-xs uppercase tracking-[0.2em] text-parchment transition-all hover:bg-amberGlow/25"
          >
            <Plus className="h-4 w-4 text-amberGlow" />
            Add Memory
          </button>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {sortedTrips.map((trip, index) => (
            <TripCard3D
              key={trip.id}
              trip={trip}
              index={index}
              featured={index === 0}
              onSelect={onSelectTrip}
            />
          ))}
        </div>
      )}
    </section>
  );
}

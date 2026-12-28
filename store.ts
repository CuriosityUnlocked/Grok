import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  bankFor,
  blankShort,
  defaultName,
  nicheById,
  type Cadence,
  type NicheId,
  type Privacy,
  type ShortItem,
  type VoiceId,
} from "@/lib/content";

export type StudioState = {
  name: string;
  handle: string;
  niche: NicheId;
  voice: VoiceId;
  privacy: Privacy;
  hourLocal: number;
  cadence: Cadence;
  armed: boolean;
  secretsReady: boolean;
  queue: ShortItem[];
  selectedId: string;
  loadNiche: (niche: NicheId) => void;
  patchChannel: (
    partial: Partial<
      Pick<
        StudioState,
        "name" | "handle" | "voice" | "privacy" | "hourLocal" | "cadence" | "armed" | "secretsReady"
      >
    >,
  ) => void;
  select: (id: string) => void;
  updateItem: (id: string, partial: Partial<Pick<ShortItem, "title" | "caption" | "tags" | "status">>) => void;
  updateBeat: (
    id: string,
    index: number,
    partial: Partial<Pick<ShortItem["beats"][number], "kicker" | "line" | "say">>,
  ) => void;
  move: (id: string, direction: -1 | 1) => void;
  remove: (id: string) => void;
  addBlank: () => void;
};

const starter = bankFor("inventions");

export const useStudio = create<StudioState>()(
  persist(
    (set) => ({
      name: "Plain Machines",
      handle: "@plainmachines",
      niche: "inventions",
      voice: "dry",
      privacy: "unlisted",
      hourLocal: 9,
      cadence: "weekdays",
      armed: false,
      secretsReady: false,
      queue: starter,
      selectedId: starter[0].id,
      loadNiche: (niche) =>
        set((state) => {
          const custom = state.queue.filter((item) => item.custom);
          const bank = bankFor(niche);
          const queue = [...bank, ...custom];
          const nextName = defaultName(state.name) ? nicheById(niche) : null;
          return {
            niche,
            queue,
            selectedId: queue[0]?.id ?? "",
            ...(nextName ? { name: nextName.name, handle: nextName.handle } : {}),
          };
        }),
      patchChannel: (partial) => set(partial),
      select: (id) => set({ selectedId: id }),
      updateItem: (id, partial) =>
        set((state) => ({
          queue: state.queue.map((item) => (item.id === id ? { ...item, ...partial } : item)),
        })),
      updateBeat: (id, index, partial) =>
        set((state) => ({
          queue: state.queue.map((item) =>
            item.id !== id
              ? item
              : {
                  ...item,
                  beats: item.beats.map((beat, beatIndex) =>
                    beatIndex === index ? { ...beat, ...partial } : beat,
                  ),
                },
          ),
        })),
      move: (id, direction) =>
        set((state) => {
          const index = state.queue.findIndex((item) => item.id === id);
          const target = index + direction;
          if (index < 0 || target < 0 || target >= state.queue.length) return state;
          const queue = [...state.queue];
          const [row] = queue.splice(index, 1);
          queue.splice(target, 0, row);
          return { queue };
        }),
      remove: (id) =>
        set((state) => {
          const queue = state.queue.filter((item) => item.id !== id);
          const selectedId = state.selectedId === id ? (queue[0]?.id ?? "") : state.selectedId;
          return { queue, selectedId };
        }),
      addBlank: () =>
        set((state) => {
          const item = blankShort();
          return { queue: [item, ...state.queue], selectedId: item.id };
        }),
    }),
    {
      name: "shortline-v1",
      skipHydration: true,
      partialize: (state) => ({
        name: state.name,
        handle: state.handle,
        niche: state.niche,
        voice: state.voice,
        privacy: state.privacy,
        hourLocal: state.hourLocal,
        cadence: state.cadence,
        armed: state.armed,
        secretsReady: state.secretsReady,
        queue: state.queue,
        selectedId: state.selectedId,
      }),
    },
  ),
);

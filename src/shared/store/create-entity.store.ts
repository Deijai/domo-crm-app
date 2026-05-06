import { create } from 'zustand';
import { BaseEntity, ID } from '../model/base.model';

export type EntityState<T extends BaseEntity> = {
  items: T[];
  selected: T | null;
  loading: boolean;
  error: string | null;
  setItems: (items: T[]) => void;
  setSelected: (item: T | null) => void;
  upsertItem: (item: T) => void;
  removeItem: (id: ID) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
};

export function createEntityStore<T extends BaseEntity>() {
  return create<EntityState<T>>((set) => ({
    items: [],
    selected: null,
    loading: false,
    error: null,

    setItems: (items) => set({ items }),
    setSelected: (selected) => set({ selected }),
    upsertItem: (item) =>
      set((state) => ({
        items: state.items.some((current) => current.id === item.id)
          ? state.items.map((current) => (current.id === item.id ? item : current))
          : [item, ...state.items],
      })),
    removeItem: (id) =>
      set((state) => ({
        items: state.items.filter((item) => item.id !== id),
      })),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
  }));
}

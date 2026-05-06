import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Note } from '../model/note.model';

export const useNoteStore = createEntityStore<Note>();

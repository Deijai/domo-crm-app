import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Note } from '../model/note.model';
import { noteService } from '../service/note.service';
import { useNoteStore } from '../store/note.store';

export const useNoteViewModel = createEntityViewModel<Note>(
  noteService,
  useNoteStore
);

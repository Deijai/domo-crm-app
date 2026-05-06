import { BaseEntity, ID } from '../model/base.model';
import { CreateEntity, FirebaseCrudService, UpdateEntity } from '../service/firebase-crud.service';
import { EntityState } from '../store/create-entity.store';

export function createEntityViewModel<T extends BaseEntity>(
  service: FirebaseCrudService<T>,
  useStore: () => EntityState<T>
) {
  return function useEntityViewModel() {
    const store = useStore();

    async function loadByTenant(tenantId: ID) {
      try {
        store.setLoading(true);
        const items = await service.listByTenant(tenantId);
        store.setItems(items);
      } catch (error: any) {
        store.setError(error.message);
        throw error;
      } finally {
        store.setLoading(false);
      }
    }

    async function getById(id: ID) {
      try {
        store.setLoading(true);
        const item = await service.getById(id);
        store.setSelected(item);
        return item;
      } catch (error: any) {
        store.setError(error.message);
        throw error;
      } finally {
        store.setLoading(false);
      }
    }

    async function create(data: CreateEntity<T>) {
      try {
        store.setLoading(true);
        const item = await service.create(data);
        store.upsertItem(item);
        return item;
      } catch (error: any) {
        store.setError(error.message);
        throw error;
      } finally {
        store.setLoading(false);
      }
    }

    async function update(id: ID, data: UpdateEntity<T>) {
      try {
        store.setLoading(true);
        await service.update(id, data);
        const item = await service.getById(id);
        if (item) store.upsertItem(item);
        return item;
      } catch (error: any) {
        store.setError(error.message);
        throw error;
      } finally {
        store.setLoading(false);
      }
    }

    async function remove(id: ID) {
      try {
        store.setLoading(true);
        await service.remove(id);
        store.removeItem(id);
      } catch (error: any) {
        store.setError(error.message);
        throw error;
      } finally {
        store.setLoading(false);
      }
    }

    return {
      ...store,
      loadByTenant,
      getById,
      create,
      update,
      remove,
    };
  };
}

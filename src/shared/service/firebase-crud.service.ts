import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  QueryConstraint,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';

import { db } from '../../config/firebase';
import { BaseEntity, ID } from '../model/base.model';

const nowIso = () => new Date().toISOString();

export type CreateEntity<T extends BaseEntity> = Omit<T, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateEntity<T extends BaseEntity> = Partial<Omit<T, 'id' | 'tenantId' | 'createdAt'>>;

export class FirebaseCrudService<T extends BaseEntity> {
  constructor(public readonly collectionName: string) {}

  async getById(id: ID): Promise<T | null> {
    const ref = doc(db, this.collectionName, id);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    return snap.data() as T;
  }

  async assertExists(id: ID, message?: string): Promise<T> {
    const entity = await this.getById(id);
    if (!entity) {
      throw new Error(message ?? `Registro não encontrado em ${this.collectionName}: ${id}`);
    }
    return entity;
  }

  async listByTenant(tenantId: ID, constraints: QueryConstraint[] = []): Promise<T[]> {
    const ref = collection(db, this.collectionName);
    const q = query(ref, where('tenantId', '==', tenantId), ...constraints);
    const snap = await getDocs(q);
    return snap.docs.map((item) => item.data() as T);
  }

  async listByField<K extends keyof T>(
    tenantId: ID,
    field: K,
    value: T[K],
    constraints: QueryConstraint[] = []
  ): Promise<T[]> {
    const ref = collection(db, this.collectionName);
    const q = query(
      ref,
      where('tenantId', '==', tenantId),
      where(String(field), '==', value as any),
      ...constraints
    );
    const snap = await getDocs(q);
    return snap.docs.map((item) => item.data() as T);
  }

  async create(data: CreateEntity<T>, customId?: ID): Promise<T> {
    const payload = {
      ...data,
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };

    if (customId) {
      const ref = doc(db, this.collectionName, customId);
      const entity = { ...payload, id: customId } as T;
      await setDoc(ref, entity);
      return entity;
    }

    const ref = await addDoc(collection(db, this.collectionName), payload);
    const entity = { ...payload, id: ref.id } as T;
    await updateDoc(doc(db, this.collectionName, ref.id), { id: ref.id });
    return entity;
  }

  async update(id: ID, data: UpdateEntity<T>): Promise<void> {
    await updateDoc(doc(db, this.collectionName, id), {
      ...data,
      updatedAt: nowIso(),
    });
  }

  async softDelete(id: ID): Promise<void> {
    await updateDoc(doc(db, this.collectionName, id), {
      active: false,
      updatedAt: nowIso(),
    });
  }

  async remove(id: ID): Promise<void> {
    await deleteDoc(doc(db, this.collectionName, id));
  }

  async getFirstByField<K extends keyof T>(tenantId: ID, field: K, value: T[K]): Promise<T | null> {
    const rows = await this.listByField(tenantId, field, value, [limit(1)]);
    return rows[0] ?? null;
  }
}

import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  QueryDocumentSnapshot,
  startAfter,
  updateDoc,
  where,
} from 'firebase/firestore';

import { db } from '@/src/config/firebase';
import { Customer } from '../model/customer.model';
import { CustomerFormData } from '../schema/customer.schema';

const COLLECTION = 'customers';
const PAGE_SIZE = 15;

type ListParams = {
  tenantId: string;
  ownerId?: string;
  search?: string;
  active?: boolean | null;
  lastDoc?: QueryDocumentSnapshot;
};

function nowIso() {
  return new Date().toISOString();
}

function normalizeText(value: string) {
  return value.trim().toLowerCase();
}

function toNumber(value?: string) {
  if (!value) return 0;

  const normalized = value
    .replace(/\./g, '')
    .replace(',', '.')
    .trim();

  const number = Number(normalized);

  return Number.isNaN(number) ? 0 : number;
}

export const CustomerService = {
  async list(params: ListParams) {
    const constraints: any[] = [
      where('tenantId', '==', params.tenantId),
      orderBy('nameSearch'),
      limit(PAGE_SIZE),
    ];

    if (params.active !== null && params.active !== undefined) {
      constraints.unshift(where('active', '==', params.active));
    }

    if (params.ownerId) {
      constraints.unshift(where('ownerId', '==', params.ownerId));
    }

    if (params.search?.trim()) {
      const search = normalizeText(params.search);

      constraints.push(where('nameSearch', '>=', search));
      constraints.push(where('nameSearch', '<=', search + '\uf8ff'));
    }

    if (params.lastDoc) {
      constraints.push(startAfter(params.lastDoc));
    }

    const q = query(collection(db, COLLECTION), ...constraints);
    const snap = await getDocs(q);

    const data = snap.docs.map((item) => item.data() as Customer);
    const lastVisible = snap.docs[snap.docs.length - 1];

    return {
      data,
      lastDoc: lastVisible,
      hasMore: snap.docs.length === PAGE_SIZE,
    };
  },

  async findById(id: string): Promise<Customer | null> {
    const ref = doc(db, COLLECTION, id);
    const snap = await getDoc(ref);

    if (!snap.exists()) return null;

    return snap.data() as Customer;
  },

  async create(data: CustomerFormData, context: { tenantId: string; ownerId: string }) {
    const createdAt = nowIso();

    const payload: Omit<Customer, 'id'> & { nameSearch: string } = {
      tenantId: context.tenantId,
      ownerId: context.ownerId,

      name: data.name.trim(),
      fantasyName: data.fantasyName?.trim() || '',
      type: data.type,
      document: data.document?.trim() || '',

      email: data.email?.trim() || '',
      phone: data.phone?.trim() || '',
      whatsapp: data.whatsapp?.trim() || '',
      website: data.website?.trim() || '',

      segmentId: data.segmentId || '',
      statusId: data.statusId || '',

      creditLimit: toNumber(data.creditLimit),
      availableCredit: toNumber(data.creditLimit),

      notes: data.notes?.trim() || '',
      active: data.active,

      createdAt,
      updatedAt: createdAt,

      nameSearch: normalizeText(data.name),
    };

    const ref = await addDoc(collection(db, COLLECTION), payload);

    await updateDoc(doc(db, COLLECTION, ref.id), {
      id: ref.id,
    });

    return {
      id: ref.id,
      ...payload,
    } as Customer;
  },

  async update(id: string, data: CustomerFormData) {
    const updatedAt = nowIso();

    const payload = {
      name: data.name.trim(),
      fantasyName: data.fantasyName?.trim() || '',
      type: data.type,
      document: data.document?.trim() || '',

      email: data.email?.trim() || '',
      phone: data.phone?.trim() || '',
      whatsapp: data.whatsapp?.trim() || '',
      website: data.website?.trim() || '',

      segmentId: data.segmentId || '',
      statusId: data.statusId || '',

      creditLimit: toNumber(data.creditLimit),

      notes: data.notes?.trim() || '',
      active: data.active,

      updatedAt,
      nameSearch: normalizeText(data.name),
    };

    await updateDoc(doc(db, COLLECTION, id), payload);

    return payload;
  },
};
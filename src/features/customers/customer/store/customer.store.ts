import { QueryDocumentSnapshot } from 'firebase/firestore';
import { create } from 'zustand';
import { Customer } from '../model/customer.model';

type CustomerStore = {
    customers: Customer[];
    selectedCustomer: Customer | null;

    loading: boolean;
    refreshing: boolean;
    loadingMore: boolean;

    search: string;
    activeFilter: boolean | null;

    lastDoc?: QueryDocumentSnapshot;
    hasMore: boolean;

    setCustomers: (customers: Customer[]) => void;
    appendCustomers: (customers: Customer[]) => void;
    setSelectedCustomer: (customer: Customer | null) => void;

    setLoading: (loading: boolean) => void;
    setRefreshing: (refreshing: boolean) => void;
    setLoadingMore: (loadingMore: boolean) => void;

    setSearch: (search: string) => void;
    setActiveFilter: (active: boolean | null) => void;

    setPagination: (data: {
        lastDoc?: QueryDocumentSnapshot;
        hasMore: boolean;
    }) => void;

    resetPagination: () => void;
};

export const useCustomerStore = create<CustomerStore>((set) => ({
    customers: [],
    selectedCustomer: null,

    loading: false,
    refreshing: false,
    loadingMore: false,

    search: '',
    activeFilter: true,

    lastDoc: undefined,
    hasMore: true,

    setCustomers: (customers) => set({ customers }),
    appendCustomers: (customers) =>
        set((state) => ({
            customers: [...state.customers, ...customers],
        })),

    setSelectedCustomer: (selectedCustomer) => set({ selectedCustomer }),

    setLoading: (loading) => set({ loading }),
    setRefreshing: (refreshing) => set({ refreshing }),
    setLoadingMore: (loadingMore) => set({ loadingMore }),

    setSearch: (search) => set({ search }),
    setActiveFilter: (activeFilter) => set({ activeFilter }),

    setPagination: ({ lastDoc, hasMore }) =>
        set({
            lastDoc,
            hasMore,
        }),

    resetPagination: () =>
        set({
            lastDoc: undefined,
            hasMore: true,
        }),
}));
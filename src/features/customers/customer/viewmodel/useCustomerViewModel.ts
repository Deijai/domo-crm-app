// src/features/customers/viewmodel/useCustomerViewModel.ts

import Toast from 'react-native-toast-message';

import { useAuthStore } from '@/src/features/auth/store/auth.store';
import { CustomerFormData } from '../schema/customer.schema';
import { CustomerService } from '../service/customer.service';
import { useCustomerStore } from '../store/customer.store';

export function useCustomerViewModel() {
  const { appUser } = useAuthStore();

  const {
    customers,
    selectedCustomer,
    loading,
    refreshing,
    loadingMore,
    search,
    activeFilter,
    lastDoc,
    hasMore,

    setCustomers,
    appendCustomers,
    setSelectedCustomer,
    setLoading,
    setRefreshing,
    setLoadingMore,
    setSearch,
    setActiveFilter,
    setPagination,
    resetPagination,
  } = useCustomerStore();

  function ensureUser() {
    if (!appUser) {
      throw new Error('Usuário não autenticado');
    }

    return appUser;
  }

  async function loadCustomers(reset = true) {
    const user = ensureUser();

    try {
      if (reset) {
        setLoading(true);
        resetPagination();
      }

      const response = await CustomerService.list({
        tenantId: user.tenantId,
        ownerId: user.id,
        search,
        active: activeFilter,
        lastDoc: reset ? undefined : lastDoc,
      });

      if (reset) {
        setCustomers(response.data);
      } else {
        appendCustomers(response.data);
      }

      setPagination({
        lastDoc: response.lastDoc,
        hasMore: response.hasMore,
      });
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Erro ao carregar clientes',
        text2: error?.message ?? 'Tente novamente',
      });
      console.warn(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
      setLoadingMore(false);
    }
  }

  async function refreshCustomers() {
    setRefreshing(true);
    await loadCustomers(true);
  }

  async function loadMoreCustomers() {
    if (loadingMore || loading || !hasMore) return;

    setLoadingMore(true);
    await loadCustomers(false);
  }

  async function findCustomerById(id: string) {
    try {
      setLoading(true);

      const customer = await CustomerService.findById(id);

      setSelectedCustomer(customer);

      return customer;
    } finally {
      setLoading(false);
    }
  }

  async function createCustomer(data: CustomerFormData) {
    const user = ensureUser();

    const customer = await CustomerService.create(data, {
      tenantId: user.tenantId,
      ownerId: user.id,
    });

    Toast.show({
      type: 'success',
      text1: 'Cliente criado com sucesso',
    });

    return customer;
  }

  async function updateCustomer(id: string, data: CustomerFormData) {
    await CustomerService.update(id, data);

    Toast.show({
      type: 'success',
      text1: 'Cliente atualizado com sucesso',
    });
  }

  async function changeSearch(value: string) {
    setSearch(value);
  }

  async function changeActiveFilter(value: boolean | null) {
    setActiveFilter(value);
  }

  return {
    customers,
    selectedCustomer,
    loading,
    refreshing,
    loadingMore,
    search,
    activeFilter,
    hasMore,

    loadCustomers,
    refreshCustomers,
    loadMoreCustomers,
    findCustomerById,
    createCustomer,
    updateCustomer,
    changeSearch,
    changeActiveFilter,
  };
}
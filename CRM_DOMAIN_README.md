# Domo CRM — Camada de Domínio Firebase

Adaptação aplicada ao projeto mantendo a organização atual em `src/features`.

## O que foi incluído

- `src/shared/model/base.model.ts`
- `src/shared/schema/base.schema.ts`
- `src/shared/service/firebase-crud.service.ts`
- `src/shared/service/relationship.service.ts`
- `src/shared/store/create-entity.store.ts`
- `src/shared/viewmodel/create-entity.viewmodel.ts`
- `src/shared/relations/crm-relations.ts`
- `src/crm-domain.ts`
- Features completas com `model`, `schema`, `service`, `store` e `viewmodel`.

## Padrão de cada entidade

Exemplo com clientes:

```txt
src/features/customers/customer
 ├─ model/customer.model.ts
 ├─ schema/customer.schema.ts
 ├─ service/customer.service.ts
 ├─ store/customer.store.ts
 └─ viewmodel/useCustomerViewModel.ts
```

## Como usar um ViewModel

```ts
import { useCustomerViewModel } from '../src/features/customers/customer/viewmodel/useCustomerViewModel';

const customerVm = useCustomerViewModel();

await customerVm.loadByTenant(appUser.tenantId);
await customerVm.create({
  tenantId: appUser.tenantId,
  name: 'Cliente Exemplo',
  type: 'company',
  ownerId: appUser.id,
  creditLimit: 0,
  availableCredit: 0,
  active: true,
});
```

## Relacionamentos

Os relacionamentos ficam centralizados em:

```txt
src/shared/relations/crm-relations.ts
```

Antes de criar ou alterar uma entidade, o service chama:

```ts
validateEntityRelations(this.collectionName, data)
```

Isso valida se os IDs relacionados existem e se pertencem ao mesmo `tenantId`.

## Auth

O `AuthService` foi ajustado para:

- criar o tenant padrão `default_tenant` no cadastro;
- criar o documento do usuário na collection `users`;
- carregar `AppUser` no login;
- bloquear usuário inativo;
- manter o Zustand separado entre `firebaseUser` e `appUser`.

## Próximo passo

A parte visual ficou preservada. Agora dá para criar telas uma por uma usando os ViewModels já prontos.

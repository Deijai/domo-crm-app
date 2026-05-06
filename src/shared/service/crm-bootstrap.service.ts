// src/shared/service/crm-bootstrap.service.ts

import { db } from '@/src/config/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

type SeedDoc = {
    collection: string;
    id: string;
    data: Record<string, any>;
};

function nowIso() {
    return new Date().toISOString();
}

async function createIfNotExists(item: SeedDoc) {
    const ref = doc(db, item.collection, item.id);
    const snap = await getDoc(ref);

    if (snap.exists()) {
        return;
    }

    await setDoc(ref, {
        id: item.id,
        ...item.data,
        createdAt: nowIso(),
        updatedAt: nowIso(),
    });
}

export async function bootstrapCrmTenant(tenantId: string) {
    const pipelineId = `${tenantId}_pipeline_default`;

    const seeds: SeedDoc[] = [
        {
            collection: 'customerStatuses',
            id: `${tenantId}_customer_status_active`,
            data: {
                tenantId,
                name: 'Ativo',
                color: '#22C55E',
                active: true,
            },
        },
        {
            collection: 'customerStatuses',
            id: `${tenantId}_customer_status_inactive`,
            data: {
                tenantId,
                name: 'Inativo',
                color: '#EF4444',
                active: true,
            },
        },
        {
            collection: 'customerSegments',
            id: `${tenantId}_customer_segment_default`,
            data: {
                tenantId,
                name: 'Geral',
                description: 'Segmento padrão para clientes',
                active: true,
            },
        },
        {
            collection: 'leadSources',
            id: `${tenantId}_lead_source_manual`,
            data: {
                tenantId,
                name: 'Manual',
                active: true,
            },
        },
        {
            collection: 'leadStatuses',
            id: `${tenantId}_lead_status_new`,
            data: {
                tenantId,
                name: 'Novo',
                orderIndex: 1,
                color: '#3B82F6',
                isConverted: false,
                isLost: false,
                active: true,
            },
        },
        {
            collection: 'leadStatuses',
            id: `${tenantId}_lead_status_contacted`,
            data: {
                tenantId,
                name: 'Em contato',
                orderIndex: 2,
                color: '#F59E0B',
                isConverted: false,
                isLost: false,
                active: true,
            },
        },
        {
            collection: 'leadStatuses',
            id: `${tenantId}_lead_status_converted`,
            data: {
                tenantId,
                name: 'Convertido',
                orderIndex: 3,
                color: '#22C55E',
                isConverted: true,
                isLost: false,
                active: true,
            },
        },
        {
            collection: 'leadStatuses',
            id: `${tenantId}_lead_status_lost`,
            data: {
                tenantId,
                name: 'Perdido',
                orderIndex: 4,
                color: '#EF4444',
                isConverted: false,
                isLost: true,
                active: true,
            },
        },
        {
            collection: 'pipelines',
            id: pipelineId,
            data: {
                tenantId,
                name: 'Funil Comercial',
                description: 'Funil padrão de vendas',
                active: true,
            },
        },
        {
            collection: 'pipelineStages',
            id: `${tenantId}_stage_prospecting`,
            data: {
                tenantId,
                pipelineId,
                name: 'Prospecção',
                orderIndex: 1,
                probability: 10,
                color: '#64748B',
                isWonStage: false,
                isLostStage: false,
                active: true,
            },
        },
        {
            collection: 'pipelineStages',
            id: `${tenantId}_stage_qualification`,
            data: {
                tenantId,
                pipelineId,
                name: 'Qualificação',
                orderIndex: 2,
                probability: 30,
                color: '#3B82F6',
                isWonStage: false,
                isLostStage: false,
                active: true,
            },
        },
        {
            collection: 'pipelineStages',
            id: `${tenantId}_stage_proposal`,
            data: {
                tenantId,
                pipelineId,
                name: 'Proposta',
                orderIndex: 3,
                probability: 60,
                color: '#F59E0B',
                isWonStage: false,
                isLostStage: false,
                active: true,
            },
        },
        {
            collection: 'pipelineStages',
            id: `${tenantId}_stage_won`,
            data: {
                tenantId,
                pipelineId,
                name: 'Ganho',
                orderIndex: 4,
                probability: 100,
                color: '#22C55E',
                isWonStage: true,
                isLostStage: false,
                active: true,
            },
        },
        {
            collection: 'pipelineStages',
            id: `${tenantId}_stage_lost`,
            data: {
                tenantId,
                pipelineId,
                name: 'Perdido',
                orderIndex: 5,
                probability: 0,
                color: '#EF4444',
                isWonStage: false,
                isLostStage: true,
                active: true,
            },
        },
        {
            collection: 'activityTypes',
            id: `${tenantId}_activity_type_call`,
            data: {
                tenantId,
                name: 'Ligação',
                icon: 'call-outline',
                color: '#3B82F6',
                active: true,
            },
        },
        {
            collection: 'activityTypes',
            id: `${tenantId}_activity_type_meeting`,
            data: {
                tenantId,
                name: 'Reunião',
                icon: 'people-outline',
                color: '#8B5CF6',
                active: true,
            },
        },
        {
            collection: 'activityTypes',
            id: `${tenantId}_activity_type_task`,
            data: {
                tenantId,
                name: 'Tarefa',
                icon: 'checkmark-circle-outline',
                color: '#22C55E',
                active: true,
            },
        },
        {
            collection: 'paymentConditions',
            id: `${tenantId}_payment_condition_cash`,
            data: {
                tenantId,
                name: 'À vista',
                installments: 1,
                intervalDays: 0,
                active: true,
            },
        },
        {
            collection: 'paymentMethods',
            id: `${tenantId}_payment_method_pix`,
            data: {
                tenantId,
                name: 'PIX',
                type: 'pix',
                active: true,
            },
        },
    ];

    for (const seed of seeds) {
        await createIfNotExists(seed);
    }
}
import { NextRequest, NextResponse } from 'next/server';
import { reportQueries, statusHistoryQueries } from '@/lib/db';
import { extractDistrict } from '@/lib/utils';

// GET all reports or filter by query params
export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const status = searchParams.get('status');
        const category = searchParams.get('category');
        const district = searchParams.get('district');
        const userId = searchParams.get('userId');

        let reports;

        if (userId) {
            reports = reportQueries.getByUserId.all(userId);
        } else if (status) {
            reports = reportQueries.getByStatus.all(status);
        } else if (category) {
            reports = reportQueries.getByCategory.all(category);
        } else if (district) {
            reports = reportQueries.getByDistrict.all(district);
        } else {
            reports = reportQueries.getAll.all();
        }

        return NextResponse.json({ reports });
    } catch (error) {
        console.error('Error fetching reports:', error);
        return NextResponse.json(
            { error: 'Erro ao buscar chamados' },
            { status: 500 }
        );
    }
}

// POST create new report
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {
            userId = null,
            category,
            description,
            photo = null,
            latitude,
            longitude,
            address = null,
        } = body;

        // Validation
        if (!category || !description || !latitude || !longitude) {
            return NextResponse.json(
                { error: 'Campos obrigatórios faltando' },
                { status: 400 }
            );
        }

        // Extract district from address
        const district = address ? extractDistrict(address) : null;

        // Insert report
        const result = reportQueries.create.run(
            userId,
            category,
            description,
            photo,
            latitude,
            longitude,
            address,
            district,
            'recebido'
        );

        const reportId = result.lastInsertRowid;

        // Create initial status history
        statusHistoryQueries.create.run(
            reportId,
            'recebido',
            'Chamado recebido',
            'Sistema'
        );

        // Fetch the created report
        const report = reportQueries.getById.get(reportId);

        return NextResponse.json(
            { message: 'Chamado criado com sucesso', report },
            { status: 201 }
        );
    } catch (error) {
        console.error('Error creating report:', error);
        return NextResponse.json(
            { error: 'Erro ao criar chamado' },
            { status: 500 }
        );
    }
}

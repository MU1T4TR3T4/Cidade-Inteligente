import { NextRequest, NextResponse } from 'next/server';
import { reportQueries, statusHistoryQueries } from '@/lib/db';

// GET single report by ID
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const report = reportQueries.getById.get(params.id);

        if (!report) {
            return NextResponse.json(
                { error: 'Chamado não encontrado' },
                { status: 404 }
            );
        }

        // Get status history
        const statusHistory = statusHistoryQueries.getByReportId.all(params.id);

        return NextResponse.json({ report, statusHistory });
    } catch (error) {
        console.error('Error fetching report:', error);
        return NextResponse.json(
            { error: 'Erro ao buscar chamado' },
            { status: 500 }
        );
    }
}

// PATCH update report status
export async function PATCH(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();
        const { status, comment = null, changedBy = 'Admin' } = body;

        if (!status) {
            return NextResponse.json(
                { error: 'Status é obrigatório' },
                { status: 400 }
            );
        }

        // Update report status
        reportQueries.updateStatus.run(status, params.id);

        // Add to status history
        statusHistoryQueries.create.run(
            params.id,
            status,
            comment,
            changedBy
        );

        // Fetch updated report
        const report = reportQueries.getById.get(params.id);

        return NextResponse.json({
            message: 'Status atualizado com sucesso',
            report
        });
    } catch (error) {
        console.error('Error updating report:', error);
        return NextResponse.json(
            { error: 'Erro ao atualizar status' },
            { status: 500 }
        );
    }
}

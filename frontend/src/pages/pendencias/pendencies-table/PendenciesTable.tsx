import { useMemo } from "react";
import {
    createColumnHelper,
    createPaginatedRowModel,
    rowPaginationFeature,
    tableFeatures,
    useTable,
} from "@tanstack/react-table";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import type { Pendency } from "../../../types/pendency";
import { pendenciesMock } from "../../../mocks/pendencies";
import { formatCurrency } from "../../../utils/formatCurrency";

import "./PendenciesTable.css";

const features = tableFeatures({
    rowPaginationFeature,
    paginatedRowModel: createPaginatedRowModel(),
});

const columnHelper = createColumnHelper<typeof features, Pendency>();

const parseDateBR = (dateStr: string): Date | null => {
    const [day, month, year] = dateStr.split("/").map(Number);
    if (!day || !month || !year) return null;
    return new Date(year, month - 1, day);
};

const getPendencyStatusInfo = (pendency: Pendency): { label: string; className: string } => {
    if (pendency.status === "Pago") {
        return { label: "Pago", className: "badge-pago" };
    }

    if (pendency.status === "Recebido") {
        return { label: "Recebido", className: "badge-pago" };
    }

    const dueDate = parseDateBR(pendency.vencimento);
    if (dueDate) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        dueDate.setHours(0, 0, 0, 0);

        const diffDays = Math.round(
            (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (diffDays < 0) {
            const atraso = Math.abs(diffDays);
            return {
                label: atraso === 1 ? "Vencido há 1 dia" : `Vencido há ${atraso} dias`,
                className: "badge-atrasado",
            };
        }

        if (diffDays === 0) {
            return { label: "Vence hoje", className: "badge-urgente" };
        }

        if (diffDays === 1) {
            return { label: "Vence amanhã", className: "badge-urgente" };
        }

        if (diffDays <= 5) {
            return { label: `Vence em ${diffDays} dias`, className: "badge-aviso" };
        }
    }

    if (pendency.tipo === "A receber") {
        return { label: "A receber", className: "badge-receber" };
    }

    return { label: "A pagar", className: "badge-pendente" };
};

interface PendenciesTableProps {
    data?: Pendency[];
    onDetails?: (pendency: Pendency) => void;
}

export default function PendenciesTable({
    data = pendenciesMock,
    onDetails,
}: PendenciesTableProps) {
    const columns = useMemo(
        () =>
            columnHelper.columns([
                columnHelper.accessor("vencimento", {
                    header: "Vencimento",
                    cell: (info) => {
                        return (
                            <p>{info.row.original.vencimento}</p>
                        )
                    }
                }),
                columnHelper.accessor("descricao", {
                    header: "Descrição",
                    cell: (info) => {
                        return (
                            <h1>{info.row.original.descricao}</h1>
                        )
                    }
                }),
                columnHelper.accessor("categoria", {
                    header: "Categoria",
                    cell: (info) => {
                        return (
                            <p>{info.row.original.vencimento}</p>
                        )
                    }
                }),
                columnHelper.accessor("valor", {
                    header: "Valor",
                    cell: (info) => {
                        const tipo = info.row.original.tipo;
                        const isReceber = tipo === "A receber";
                        const sinal = isReceber ? "+" : "-";
                        return (
                            <span className={isReceber ? "valor-entrada" : "valor-saida"}>
                                {sinal} {formatCurrency(info.getValue())}
                            </span>
                        );
                    },
                }),
                columnHelper.display({
                    id: "statusAcao",
                    header: "Status / Ação",
                    cell: (info) => {
                        const { label, className } = getPendencyStatusInfo(info.row.original);
                        return <span className={`badge ${className}`}>{label}</span>;
                    },
                }),
                columnHelper.display({
                    id: "detalhes",
                    header: "",
                    cell: (info) => (
                        <button
                            type="button"
                            className="details-btn"
                            onClick={() => onDetails?.(info.row.original)}
                        >
                            <Eye size={15} />
                            Detalhes
                        </button>
                    ),
                }),
            ]),
        [onDetails]
    );

    const table = useTable({
        features,
        data,
        columns,
        initialState: {
            pagination: {
                pageIndex: 0,
                pageSize: 10,
            },
        },
    });

    const pageIndex = table.state.pagination.pageIndex;
    const pageSize = table.state.pagination.pageSize;
    const pageCount = table.getPageCount();
    const startItem = data.length === 0 ? 0 : pageIndex * pageSize + 1;
    const endItem = Math.min((pageIndex + 1) * pageSize, data.length);

    return (
        <div className="pendencies-container">
            <div className="pendencies-header">
                <h1>Todas as pendências</h1>
                <p>
                    {data.length}{" "}
                    {data.length === 1 ? "pendência encontrada" : "pendências encontradas"}
                </p>
            </div>

            <div className="table-wrapper">
                <table className="pendencies-table">
                    <thead>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th key={header.id}>
                                        {header.isPlaceholder ? null : (
                                            <table.FlexRender header={header} />
                                        )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="empty-state">
                                    Nenhuma pendência encontrada.
                                </td>
                            </tr>
                        ) : (
                            table.getRowModel().rows.map((row) => (
                                <tr key={row.id}>
                                    {row.getAllCells().map((cell) => (
                                        <td key={cell.id}>
                                            <table.FlexRender cell={cell} />
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {pageCount > 1 && (
                <div className="pagination">
                    <span className="pagination-info">
                        Mostrando {startItem}–{endItem} de {data.length} registros
                    </span>

                    <div className="pagination-controls">
                        <button
                            type="button"
                            className="pagination-btn"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            <ChevronLeft size={16} />
                            Anterior
                        </button>

                        <span className="pagination-page">
                            Página {pageIndex + 1} de {pageCount}
                        </span>

                        <button
                            type="button"
                            className="pagination-btn"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            Próxima
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

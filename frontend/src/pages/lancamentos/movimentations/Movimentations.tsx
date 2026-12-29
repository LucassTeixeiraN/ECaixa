import {
    createColumnHelper,
    createPaginatedRowModel,
    rowPaginationFeature,
    tableFeatures,
    useTable,
} from "@tanstack/react-table";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type Movimentation } from "../../../types/movimation";
import { movimentationMock } from "../../../mocks/movimentations";
import { formatCurrency } from "../../../utils/formatCurrency";

import "./Movimentations.css";

const features = tableFeatures({
    rowPaginationFeature,
    paginatedRowModel: createPaginatedRowModel(),
});
const columnHelper = createColumnHelper<typeof features, Movimentation>();

const columns = columnHelper.columns([
    columnHelper.accessor("data", {
        header: "Data",
    }),
    columnHelper.accessor("descricao", {
        header: "Descrição",
    }),
    columnHelper.accessor("categoria", {
        header: "Categoria",
    }),
    columnHelper.accessor("tipo", {
        header: "Tipo",
        cell: (info) => {
            const tipo = info.getValue();
            return (
                <span className={`badge ${tipo === "Entrada" ? "badge-entrada" : "badge-saida"}`}>
                    {tipo}
                </span>
            );
        },
    }),
    columnHelper.accessor("pagamento", {
        header: "Pagamento",
    }),
    columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => {
            const status = info.getValue();
            return (
                <span className={`badge ${status === "Pago" ? "badge-pago" : "badge-pendente"}`}>
                    {status}
                </span>
            );
        },
    }),
    columnHelper.accessor("valor", {
        header: "Valor",
        cell: (info) => {
            const tipo = info.row.original.tipo;
            const sinal = tipo === "Entrada" ? "+" : "-";
            return (
                <span className={tipo === "Entrada" ? "valor-entrada" : "valor-saida"}>
                    {sinal} {formatCurrency(info.getValue())}
                </span>
            );
        },
    }),
]);

interface MovimentationsProps {
    data?: Movimentation[];
}

export default function Movimentations({ data = movimentationMock }: MovimentationsProps) {
    const table = useTable({
        features,
        data,
        columns,
        initialState: {
            pagination: {
                pageIndex: 0,
                pageSize: 8,
            },
        },
    });

    const pageIndex = table.state.pagination.pageIndex;
    const pageSize = table.state.pagination.pageSize;
    const pageCount = table.getPageCount();
    const startItem = data.length === 0 ? 0 : pageIndex * pageSize + 1;
    const endItem = Math.min((pageIndex + 1) * pageSize, data.length);

    return (
        <div className="move-container">
            <div className="move-header">
                <h1>Todas as movimentações</h1>
                <p>
                    {data.length} {data.length === 1 ? "registro encontrado" : "registros encontrados"}
                </p>
            </div>

            <div className="table-wrapper">
                <table className="move-table">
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
                                    Nenhuma movimentação encontrada.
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
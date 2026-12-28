import {
    createColumnHelper,
    tableFeatures,
    useTable,
} from "@tanstack/react-table";

import "./Movimentations.css";

export interface Movimentation {
    id: number;
    data: string;
    descricao: string;
    categoria: string;
    tipo: "Entrada" | "Saída";
    pagamento: string;
    status: "Pago" | "Pendente";
    valor: number;
}

const formatCurrency = (value: number) =>
    new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(value);

const features = tableFeatures({});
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

const mockData: Movimentation[] = [
    {
        id: 1,
        data: "28/12/2026",
        descricao: "Venda de produtos",
        categoria: "Vendas",
        tipo: "Entrada",
        pagamento: "PIX",
        status: "Pago",
        valor: 1250.0,
    },
    {
        id: 2,
        data: "27/12/2026",
        descricao: "Conta de energia",
        categoria: "Despesas Fixas",
        tipo: "Saída",
        pagamento: "Boleto",
        status: "Pendente",
        valor: 340.5,
    },
];

interface MovimentationsProps {
    data?: Movimentation[];
}

export default function Movimentations({ data = mockData }: MovimentationsProps) {
    const table = useTable({
        features,
        data,
        columns,
    });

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
        </div>
    );
}
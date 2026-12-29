import { type Movimentation } from "../types/movimation";

export const movimentationMock: Movimentation[] = [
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
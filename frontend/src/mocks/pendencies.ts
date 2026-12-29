import type { Pendency } from "../types/pendency";

const formatDateOffset = (daysFromToday: number) => {
    const date = new Date();
    date.setDate(date.getDate() + daysFromToday);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
};

export const pendenciesMock: Pendency[] = [
    {
        id: 1,
        vencimento: formatDateOffset(1),
        descricao: "Aluguel do ponto comercial",
        categoria: "Despesas Fixas",
        tipo: "A pagar",
        valor: 1800.0,
        status: "Pendente",
    },
    {
        id: 2,
        vencimento: formatDateOffset(2),
        descricao: "Fatura fornecedor de bebidas",
        categoria: "Fornecedores",
        tipo: "A pagar",
        valor: 720.0,
        status: "Pendente",
    },
    {
        id: 3,
        vencimento: formatDateOffset(0),
        descricao: "Conta de energia elétrica",
        categoria: "Despesas Fixas",
        tipo: "A pagar",
        valor: 320.0,
        status: "Pendente",
    },
    {
        id: 4,
        vencimento: formatDateOffset(10),
        descricao: "Venda parcelada - Cliente João",
        categoria: "Vendas",
        tipo: "A receber",
        valor: 950.0,
        status: "Pendente",
    },
    {
        id: 5,
        vencimento: formatDateOffset(14),
        descricao: "Serviço de entrega mensal",
        categoria: "Serviços",
        tipo: "A receber",
        valor: 1240.0,
        status: "Pendente",
    },
    {
        id: 6,
        vencimento: formatDateOffset(-2),
        descricao: "Internet fibra empresarial",
        categoria: "Despesas Fixas",
        tipo: "A pagar",
        valor: 189.9,
        status: "Pago",
    },
    {
        id: 7,
        vencimento: formatDateOffset(8),
        descricao: "Pagamento cliente Maria",
        categoria: "Vendas",
        tipo: "A receber",
        valor: 650.0,
        status: "Pendente",
    },
];

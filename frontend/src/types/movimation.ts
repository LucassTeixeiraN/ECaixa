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
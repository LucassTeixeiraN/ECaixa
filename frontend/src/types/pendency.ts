export type PendencyType = "A pagar" | "A receber";

export type PendencyStatus = "Pendente" | "Pago" | "Recebido";

export interface Pendency {
    id: number;
    vencimento: string;
    descricao: string;
    categoria: string;
    tipo: PendencyType;
    valor: number;
    status: PendencyStatus;
}

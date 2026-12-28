import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Movimentation } from "../movimentations/Movimentations";

import "./NewMovimentationModal.css";

interface NewMovimentationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (movimentation: Omit<Movimentation, "id">) => void;
}

const getTodayInputValue = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

const formatInputDateToBR = (isoDate: string) => {
    const [year, month, day] = isoDate.split("-");
    if (!year || !month || !day) return isoDate;
    return `${day}/${month}/${year}`;
};

export default function NewMovimentationModal({
    isOpen,
    onClose,
    onSave,
}: NewMovimentationModalProps) {
    const [tipo, setTipo] = useState<"Entrada" | "Saída">("Entrada");
    const [descricao, setDescricao] = useState("");
    const [valor, setValor] = useState("");
    const [data, setData] = useState(getTodayInputValue);
    const [categoria, setCategoria] = useState("Vendas");
    const [pagamento, setPagamento] = useState("PIX");
    const [status, setStatus] = useState<"Pago" | "Pendente">("Pago");

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const resetForm = () => {
        setTipo("Entrada");
        setDescricao("");
        setValor("");
        setData(getTodayInputValue());
        setCategoria("Vendas");
        setPagamento("PIX");
        setStatus("Pago");
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const parsedValue = Number(valor);
        if (!descricao.trim() || Number.isNaN(parsedValue) || parsedValue <= 0) {
            return;
        }

        onSave({
            data: formatInputDateToBR(data),
            descricao: descricao.trim(),
            categoria,
            tipo,
            pagamento,
            status,
            valor: parsedValue,
        });

        resetForm();
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal-content"
                role="dialog"
                aria-modal="true"
                aria-labelledby="new-movimentation-title"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="modal-header">
                    <div>
                        <h2 id="new-movimentation-title">Novo Lançamento</h2>
                        <p>Registre uma nova entrada ou saída no caixa.</p>
                    </div>
                    <button
                        type="button"
                        className="modal-close-btn"
                        onClick={onClose}
                        aria-label="Fechar modal"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form className="modal-form" onSubmit={handleSubmit}>
                    <div className="type-toggle">
                        <button
                            type="button"
                            className={`type-btn ${tipo === "Entrada" ? "active-entrada" : ""}`}
                            onClick={() => setTipo("Entrada")}
                        >
                            Entrada
                        </button>
                        <button
                            type="button"
                            className={`type-btn ${tipo === "Saída" ? "active-saida" : ""}`}
                            onClick={() => setTipo("Saída")}
                        >
                            Saída
                        </button>
                    </div>

                    <label className="modal-field">
                        Descrição
                        <input
                            type="text"
                            placeholder="Ex: Venda de produtos, Conta de energia..."
                            value={descricao}
                            onChange={(event) => setDescricao(event.target.value)}
                            required
                        />
                    </label>

                    <div className="modal-row">
                        <label className="modal-field">
                            Valor (R$)
                            <input
                                type="number"
                                step="0.01"
                                min="0.01"
                                placeholder="0,00"
                                value={valor}
                                onChange={(event) => setValor(event.target.value)}
                                required
                            />
                        </label>

                        <label className="modal-field">
                            Data
                            <input
                                type="date"
                                value={data}
                                onChange={(event) => setData(event.target.value)}
                                required
                            />
                        </label>
                    </div>

                    <div className="modal-row">
                        <label className="modal-field">
                            Categoria
                            <select
                                value={categoria}
                                onChange={(event) => setCategoria(event.target.value)}
                            >
                                <option value="Vendas">Vendas</option>
                                <option value="Serviços">Serviços</option>
                                <option value="Despesas Fixas">Despesas Fixas</option>
                                <option value="Fornecedores">Fornecedores</option>
                                <option value="Salários">Salários</option>
                                <option value="Outros">Outros</option>
                            </select>
                        </label>

                        <label className="modal-field">
                            Pagamento
                            <select
                                value={pagamento}
                                onChange={(event) => setPagamento(event.target.value)}
                            >
                                <option value="PIX">PIX</option>
                                <option value="Dinheiro">Dinheiro</option>
                                <option value="Cartão de Crédito">Cartão de Crédito</option>
                                <option value="Cartão de Débito">Cartão de Débito</option>
                                <option value="Boleto">Boleto</option>
                                <option value="Transferência">Transferência</option>
                            </select>
                        </label>
                    </div>

                    <label className="modal-field">
                        Status
                        <select
                            value={status}
                            onChange={(event) =>
                                setStatus(event.target.value as "Pago" | "Pendente")
                            }
                        >
                            <option value="Pago">Pago</option>
                            <option value="Pendente">Pendente</option>
                        </select>
                    </label>

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="modal-cancel-btn"
                            onClick={onClose}
                        >
                            Cancelar
                        </button>
                        <button type="submit" className="modal-save-btn">
                            Salvar Lançamento
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

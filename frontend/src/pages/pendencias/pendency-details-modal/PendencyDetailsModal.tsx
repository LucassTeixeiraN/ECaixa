import { useEffect, useState } from "react";
import { Trash2, X } from "lucide-react";
import type { Pendency, PendencyStatus, PendencyType } from "../../../types/pendency";

import "./PendencyDetailsModal.css";

interface PendencyDetailsModalProps {
    pendency: Pendency | null;
    onClose: () => void;
    onUpdate: (updated: Pendency) => void;
    onDelete?: (id: number) => void;
}

const formatBRDateToInput = (brDate: string) => {
    const [day, month, year] = brDate.split("/");
    if (!day || !month || !year) return "";
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};

const formatInputDateToBR = (isoDate: string) => {
    const [year, month, day] = isoDate.split("-");
    if (!year || !month || !day) return isoDate;
    return `${day}/${month}/${year}`;
};

export default function PendencyDetailsModal({
    pendency,
    onClose,
    onUpdate,
    onDelete,
}: PendencyDetailsModalProps) {
    const [tipo, setTipo] = useState<PendencyType>("A pagar");
    const [descricao, setDescricao] = useState("");
    const [valor, setValor] = useState("");
    const [vencimento, setVencimento] = useState("");
    const [categoria, setCategoria] = useState("Despesas Fixas");
    const [status, setStatus] = useState<PendencyStatus>("Pendente");

    useEffect(() => {
        if (!pendency) return;

        setTipo(pendency.tipo);
        setDescricao(pendency.descricao);
        setValor(String(pendency.valor));
        setVencimento(formatBRDateToInput(pendency.vencimento));
        setCategoria(pendency.categoria);
        setStatus(pendency.status);
    }, [pendency]);

    useEffect(() => {
        if (!pendency) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [pendency, onClose]);

    if (!pendency) return null;

    const handleTipoChange = (novoTipo: PendencyType) => {
        setTipo(novoTipo);
        if (novoTipo === "A pagar" && status === "Recebido") {
            setStatus("Pago");
        } else if (novoTipo === "A receber" && status === "Pago") {
            setStatus("Recebido");
        }
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const parsedValue = Number(valor);
        if (!descricao.trim() || Number.isNaN(parsedValue) || parsedValue <= 0) {
            return;
        }

        onUpdate({
            id: pendency.id,
            vencimento: formatInputDateToBR(vencimento),
            descricao: descricao.trim(),
            categoria,
            tipo,
            valor: parsedValue,
            status,
        });

        onClose();
    };

    const handleDelete = () => {
        onDelete?.(pendency.id);
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal-content"
                role="dialog"
                aria-modal="true"
                aria-labelledby="pendency-details-title"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="modal-header">
                    <div>
                        <h2 id="pendency-details-title">Detalhes da Pendência</h2>
                        <p>Visualize ou edite as informações deste registro.</p>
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
                            className={`type-btn ${tipo === "A pagar" ? "active-saida" : ""}`}
                            onClick={() => handleTipoChange("A pagar")}
                        >
                            A pagar
                        </button>
                        <button
                            type="button"
                            className={`type-btn ${tipo === "A receber" ? "active-entrada" : ""}`}
                            onClick={() => handleTipoChange("A receber")}
                        >
                            A receber
                        </button>
                    </div>

                    <label className="modal-field">
                        Descrição
                        <input
                            type="text"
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
                                value={valor}
                                onChange={(event) => setValor(event.target.value)}
                                required
                            />
                        </label>

                        <label className="modal-field">
                            Vencimento
                            <input
                                type="date"
                                value={vencimento}
                                onChange={(event) => setVencimento(event.target.value)}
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
                                <option value="Despesas Fixas">Despesas Fixas</option>
                                <option value="Fornecedores">Fornecedores</option>
                                <option value="Vendas">Vendas</option>
                                <option value="Serviços">Serviços</option>
                                <option value="Salários">Salários</option>
                                <option value="Outros">Outros</option>
                            </select>
                        </label>

                        <label className="modal-field">
                            Status
                            <select
                                value={status}
                                onChange={(event) =>
                                    setStatus(event.target.value as PendencyStatus)
                                }
                            >
                                <option value="Pendente">Pendente</option>
                                {tipo === "A pagar" ? (
                                    <option value="Pago">Pago</option>
                                ) : (
                                    <option value="Recebido">Recebido</option>
                                )}
                            </select>
                        </label>
                    </div>

                    <div className="modal-actions modal-actions-split">
                        {onDelete ? (
                            <button
                                type="button"
                                className="modal-delete-btn"
                                onClick={handleDelete}
                            >
                                <Trash2 size={15} />
                                Excluir
                            </button>
                        ) : (
                            <span />
                        )}

                        <div className="modal-actions-right">
                            <button
                                type="button"
                                className="modal-cancel-btn"
                                onClick={onClose}
                            >
                                Cancelar
                            </button>
                            <button type="submit" className="modal-save-btn">
                                Salvar alterações
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

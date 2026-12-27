import SidebarItem from "./sidebarItem/SidebarItem";
import { ChartNoAxesCombined, SquarePlus, ClockArrowDown, Settings } from "lucide-react"

import "./Sidebar.css";
import logo from "../../assets/imgs/logo leal.jpg"

export default function Sidebar() {
    const sidebarItems = [
        { id: 0, icon: ChartNoAxesCombined, text: "Dashboard" },
        { id: 1, icon: SquarePlus, text: "Lançamentos" },
        { id: 2, icon: ClockArrowDown, text: "Pendências" },
        { id: 4, icon: Settings, text: "Configurações" },
    ]

    return (
        <div className="sidebar">
            <div className="logo-container">
                <img src={logo} alt="Logo da Leal" />
                <h1>E-Caixa</h1>
            </div>
            <span>
                MENU PRINCIPAL
            </span>
            <nav>
                {sidebarItems.map(item => {
                    return (
                        <SidebarItem key={item.id} icon={item.icon} text={item.text} />
                    )
                }
                )}
            </nav>
        </div>
    );
}
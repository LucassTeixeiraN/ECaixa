import SidebarItem from "./sidebarItem/SidebarItem";
import { ChartNoAxesCombined, SquarePlus, ClockArrowDown, Settings } from "lucide-react"

import "./Sidebar.css";
import logo from "../../assets/imgs/logo leal.jpg"

export default function Sidebar() {
    const sidebarItems = [
        { id: 1, icon: SquarePlus, text: "Lançamentos", path: "/lancamentos" },
        { id: 2, icon: ClockArrowDown, text: "Pendências", path: "/pendencias" },
        { id: 0, icon: ChartNoAxesCombined, text: "Dashboard", path: "" },
        { id: 4, icon: Settings, text: "Configurações", path: "" },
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
                        <SidebarItem
                            key={item.id}
                            icon={item.icon}
                            text={item.text}
                            path={item.path}
                        />
                    )
                }
                )}
            </nav>
        </div>
    );
}
import "./Navigator.css"
import sLogo from "../../assets/s_logo.png"
import { RiHome9Line } from "react-icons/ri";
import { IoIosSearch } from "react-icons/io";
import { RiHome9Fill } from "react-icons/ri";
import { useCallback, useRef, useState } from "react";
import clsx from "clsx";

function Navigator() {
    const [activeNavItem, setActiveNavItem] = useState("home");

    return <>
        <aside className="navigator">
            <div className="logo-container">
                <img className="s-logo" src={sLogo} alt="S Logo" />
            </div>

            <div className="nav-items">
                <span className={
                    clsx(
                        "nav-item",
                        {"active": activeNavItem === "home"}
                    )
                }
                    onClick={() => setActiveNavItem("home")}
                >
                    {activeNavItem === "home" ? <RiHome9Fill /> : <RiHome9Line />}
                </span>
                <span className={
                    clsx(
                        "nav-item",
                        {"active": activeNavItem === "search"}
                    )
                }
                    onClick={() => setActiveNavItem("search")}
                >
                    <IoIosSearch />
                </span>
            </div>
        </aside>
    </>
}

export default Navigator
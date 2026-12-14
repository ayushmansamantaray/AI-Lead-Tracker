
import React from "react";

function Navbar({ activePage, setActivePage }) {
    const navItems = ["Dashboard", "Add Lead", "Lead Management"];

    return (
        <nav className="navbar">
            <div className="logo">
                <span>⚡</span> LeadTracker AI
            </div>

            <div className="nav-links">
                {navItems.map((item) => (
                    <button
                        key={item}
                        className={activePage === item ? "active" : ""}
                        onClick={() => setActivePage(item)}
                    >
                        {item}
                    </button>
                ))}
            </div>
        </nav>
    );
}

export default Navbar;

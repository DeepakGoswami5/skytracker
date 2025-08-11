import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
    const location = useLocation();

    const navLinks = [
        { path: "/", label: "Home" },
        { path: "/about", label: "About" },
    ];

    return (
        <nav style={styles.nav}>
            <h2 style={styles.logo}>🌤 Sky Tracker</h2>
            <div style={styles.links}>
                {navLinks.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        style={{
                            ...styles.link,
                            ...(location.pathname === link.path ? styles.active : {}),
                        }}
                    >
                        {link.label}
                    </Link>
                ))}
            </div>
        </nav>
    );
};

const styles: Record<string, React.CSSProperties> = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        background: "#1e3a8a",
        color: "#fff",
    },
    logo: {
        margin: 0,
    },
    links: {
        display: "flex",
        gap: "15px",
    },
    link: {
        textDecoration: "none",
        color: "#fff",
        fontWeight: "500",
    },
    active: {
        borderBottom: "2px solid white",
    },
};

export default Navbar;

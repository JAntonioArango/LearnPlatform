import "./Navigation.css";

function Navigation({ items, mobile = false }) {
    const visibleItems = items.filter(item => mobile || !item.mobileOnly);

    return (
        <nav className={mobile ? "mobile-nav" : "header-nav"}>
            {visibleItems.map(item => (
                <a
                    key={item.label}
                    href={item.href}
                    className={item.active ? "active" : ""}
                >
                    {item.label}
                </a>
            ))}
        </nav>
    );
}

export default Navigation;

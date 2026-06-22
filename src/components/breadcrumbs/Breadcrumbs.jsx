import "./Breadcrumbs.css";

const breadcrumbItems = [
    { label: 'My Account', href: '#' },
    { label: 'Trainings',  href: '#' },
    { label: 'Add training' },
];

function Breadcrumbs() {
    return (
        <nav className="breadcrumb">
            {breadcrumbItems.map((item, index) => {
                const isLast = index === breadcrumbItems.length - 1;
                return (
                    <span key={item.label} className="breadcrumb-item">
                        {isLast ? (
                            <span className="breadcrumb-current">{item.label}</span>
                        ) : (
                            <>
                                <a href={item.href} className="breadcrumb-link">{item.label}</a>
                                <span className="breadcrumb-separator">›</span>
                            </>
                        )}
                    </span>
                );
            })}
        </nav>
    );
}

export default Breadcrumbs;

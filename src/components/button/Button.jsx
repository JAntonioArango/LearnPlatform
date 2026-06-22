import "./Button.css";

function ButtonPrime() {
    return (
        <button className="btn-primary">
            Button Prime
        </button>
    )
}


function ButtonSecondary() {
    return (
        <button className="btn-secondary">
            Button Secondary
        </button>
    )
}


function ButtonImportant() {
    return (
        <button className="btn-important">
            Button Important
        </button>
    )
}

export { ButtonPrime, ButtonSecondary, ButtonImportant };

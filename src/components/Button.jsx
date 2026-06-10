function ButtonPrime() {
    return (
        <button className="btn btn-primary">
            Button Prime
        </button>
    )
}


function ButtonSecondary() {
    return (
        <button className="btn btn-secondary">
            Button Secondary
        </button>
    )
}


function ButtonImportant() {
    return (
        <button className="btn btn-important" disabled>
            Button Important
        </button>
    )
}

export { ButtonPrime, ButtonSecondary, ButtonImportant };
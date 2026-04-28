const AnotherComponent = () => {
    const handleClick = () => {
        alert("Clicou no botão 1")
    }

    return (
        <div>
            <p>New component</p>
            <button onClick={handleClick}>Evento de click</button>
            <hr/>
            <button onClick={() => {alert("Alerta segundo click")}}>Evento de click 2</button>
        </div>
    )
}

export default AnotherComponent
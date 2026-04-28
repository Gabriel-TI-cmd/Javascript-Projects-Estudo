const RenderCond = (props) => {
    return (
        <div>
            {props.x > 5 && <p>X é o maio número</p>}
            {props.x > 5 ? <p>X é maior que 5</p>: <p>X é menor que 5</p> }
        </div>
    )
}

export default RenderCond;
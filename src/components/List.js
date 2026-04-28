const List = () => {
const items = [{
    id: 1,
    name: 'Gabriel'
}, {
    id: 2,
    name: 'Pedro'
}, {
    id: 3,
    name: 'Grazi'
}, {
    id: 4,
    name: 'Laura'
}
]

    return(
        <div>
            {items.map((item) => (
                <p key={item.id}>
                    {item.id} - {item.name}
                </p>
            ))}
        </div>
    )
}

export default List
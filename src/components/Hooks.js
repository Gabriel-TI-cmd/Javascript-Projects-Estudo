import {useState, useEffect} from 'react';

const Hooks = () => {
    let idade = 30;
    const [novaIdade, setNovaIdade] = useState(41);

    const changeAge = () => {
        idade = 31;
        console.log(idade)
    };

    const newAge = () => {
        setNovaIdade(45)
    };

    useEffect(() => {

    })

    return (
        <div>
            <p>Idade: {idade}</p>
            <button onClick={changeAge}>Mude a idade</button>
            <hr/>
            <p>Nova Idade: {novaIdade}</p>
            <button onClick={newAge}>Mude a nova idade</button>
        </div>
    )
};

export default Hooks
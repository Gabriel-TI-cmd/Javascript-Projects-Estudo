import night_landscape from '../assets/img2.jpg'

const Images = () => {
    return (
        <div>
            <img src="/img1.jpg" alt="imagem"/>
            <img src={night_landscape} alt="paisagem noturna"/>
        </div>
    )
}

export default Images
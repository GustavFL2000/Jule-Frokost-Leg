import './styles/App.css'
import { useState } from 'react'

function App() {

    const [flippedCards, setFlippedCards] = useState([]);
    const [point, setPoint] = useState([0, 0]);

    const images = [
        {
            image: "avavav.png",
            text: "Duel: Øl-curling. Skub en kapsel hen over bordet. Tættest på kanten uden at falde ned vinder. Plus 1 point til vinderen"
        },
        {
            image: "avrøv.JPEG",
            text: "Udfordring: Lav støvledansen. Plus 1 point for udførelse"
        },
        {
            image: "bardakriger.png",
            text: "Bonanza: I har ramt spilmester martin. -1 point til det hold Normann er på :)"
        },
        {
            image: "desejedrenge.png",
            text: "Udfordring: Løb rudt om huset og tilbage på under 30 sekunder. Plus 1 point"
        },
        {
            image: "flotguldbillede.jpg",
            text: "Duel: Lav en lækker og spændende drink til bardakrigeren. Vinderen får 1 point"
        },
        {
            image: "HANSPIK.jpg",
            text: "Udfordring: Uden at kunne se tegn en fra det andet hold. Dit eget hold skal gætte hvem du har tegnet. Plus 2 point for rigitgt gæt"
        },
        {
            image: "hrskidesen.png",
            text: "Udfordring: 2 Spillere fra holdet skal tage et shot. Plus 2 point til holdet"
        },
        {
            image: "hår.png",
            text: "Duel: Spil en rundte krig. Vinderen får 1 point"
        },
        {
            image: "julehold.JPEG",
            text: "Bonanza: Lad os tage et gruppe billede hvis det ikke er gjort endnu. Plus 1 point til begge hold"
        },
        {
            image: "julehold2.JPEG",
            text: "Udfordring: Smag 3 pilsner og gæt rigtigt. Point for hvert rigtige gæt"
        },
        {
            image: "kysse.png",
            text: "Udfordring: Brug AI til at generere det sjoveste billede. Plus 1 point til vinderen"
        },
        {
            image: "poulsen.png",
            text: "Undersøgelse: Hvis en fra dit hold har noget Agf releteret på. Plus 3 point til holdet"
        },
        {
            image: "sminister.jpg",
            text: "Undersøgelse: Hvis S og skipper tilsammen vejer mere end 195 kg. Plus 3 point til holdet"
        },
        {
            image: "SKIPPERNUMSEGØJ.jpg",
            text: "Udfordring: Spis chilli. Genneførelse plus 4 point, ikke gennemført minus 1 point"
        },
        {
            image: "valdetissemand.png",
            text: "Spørgsmål: Hvilken julekage er den ældste vi kender til. Plus 2 point"
        }
    ];

    function flipCard(index) {
        if (flippedCards.includes(index)) {
            setFlippedCards(flippedCards.filter(i => i !== index));
        } else {
            setFlippedCards([...flippedCards, index]);
        }
    }

    function givePoint(hold) {
        const newPoint = [...point];
        newPoint[hold] += 1;
        setPoint(newPoint);
    }

    function removePoint(hold) {
        const newPoint = [...point];
        newPoint[hold] -= 1;
        setPoint(newPoint);
    }


    return (
        <>
            <div className="snow"></div>
            <div className='Base'>
                <h1 className='Overskrift'>Jule Frokost Leg</h1>
                <p>Skæg og ballade kan forkomme</p>

                <div className="PointButtons">
                    <button className='Button1' onClick={() => givePoint(0)}>
                        Hold 1: {point[0]}
                    </button>

                    <button className='MinusButton' onClick={() => removePoint(0)}>
                        -
                    </button>

                    <button className='Button2' onClick={() => givePoint(1)}>
                        Hold 2: {point[1]}
                    </button>

                    <button className='MinusButton' onClick={() => removePoint(1)}>
                        -
                    </button>
                </div>
            </div>
            <div className='Billeder'>
                {images.map((image, index) => (
                    <div
                        className={`Kort ${flippedCards.includes(index) ? 'Vendt' : ''}`}
                        key={index}
                        onClick={() => flipCard(index)}
                    >

                        <div className="KortIndhold">

                            <div className="Forside">
                                <img
                                    src={`/images/${image.image}`}
                                    alt={image.image}
                                />
                            </div>

                            <div className="Bagside">
                                <p>{image.text}</p>
                            </div>

                        </div>

                    </div>
                ))}
            </div>
        </>


    )
}

export default App

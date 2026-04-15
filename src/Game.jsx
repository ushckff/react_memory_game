import { useState } from "react";
import CARDS from "./cards";

const Game = () => {
  const greyCard =
    "https://content.nebo.by/photos/stroymaterialy/big/RAL-7024-Grafitovii-serii.png";
  const [cards, setCards] = useState([...CARDS]);
  const [lastCard, setLastCard] = useState(null);
  function onTurn(currentCard) {
    setCards((cards) =>
      cards.map((card) =>
        card.id === currentCard.id ? { ...card, isOpen: true } : card,
      ),
    );

    if (currentCard.isOpen) return;

    if (!lastCard) {
      setLastCard(currentCard);
      return;
    }

    if (currentCard.color === lastCard.color) {
      setLastCard(null);
      return;
    }

    setCards((cards) =>
      cards.map((card) =>
        card.id === lastCard.id ? { ...card, isOpen: false } : card,
      ),
    );
    setLastCard(currentCard);
  }
  return (
    <div className="game">
      <h1 className="game__title">MEMORY GAME</h1>
      <ul className="game__list">
        {cards.map((card) => (
          <li key={card.id} onClick={() => onTurn(card)} className="card">
            <img
              src={card.isOpen ? card.url : greyCard}
              alt="фото карточки"
              className="card__img"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Game;

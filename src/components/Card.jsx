import React from "react";

function Card({ cardData }) {
  return (
    <div className="gridPost">
      <h1>{cardData.title}</h1>

      {cardData.post_hint === "image" ? (
        <img width="200px" src={cardData.url} alt={cardData.title} />
      ) : (
        <p>{cardData.author}</p>
      )}
    </div>
  );
}

export default Card;

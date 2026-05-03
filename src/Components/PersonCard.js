import React from "react";
import "./PersonCard.css";
 
function PersonCard({ person }) {
  const { fullName, bio, imgSrc, profession } = person;
 
  return (
    <article className="card" aria-label={`Profile card for ${fullName}`}>
      <div
        className="card__bg-image"
        style={{ "--card-img": `url(${imgSrc})` }}
      />
      <div className="card__aura" />
      <div className="card__shimmer" aria-hidden="true" />
 
      <div className="card__body">
        <span className="card__profession">{profession}</span>
        <h2 className="card__name">{fullName}</h2>
        <div className="card__divider" />
        <p className="card__bio">{bio}</p>
      </div>
    </article>
  );
}
 
export default PersonCard;
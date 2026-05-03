import React from "react";
import "./PersonCard.css";
 

function PersonCard({ person }) {
  const { fullName, bio, src, profession } = person;
 
  return (
    <article className="card">
      
 
      {/* Text */}
      <div className="card__body">
        
        <span className="card__profession">{profession}</span>
 
       
        <h2 className="card__name">{fullName}</h2>
 
        {/* Divider */}
        <div className="card__divider" />
 
        {/* Bio */}
        <p className="card__bio">{bio}</p>
      </div>
    </article>
  );
}
 
export default PersonCard;
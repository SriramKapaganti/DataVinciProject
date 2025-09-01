import React from "react";
import { Link } from "react-router-dom";
import "./index.css";

const ProductDetails = () => {
  return (
    <div className="product-details">
      {/* Reward Points */}
      <div className="reward-section">
        <img
          src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756700313/a4ae2eaca1629c3adae1c7714b22764214572002_bnq74x.png"
          alt="Reward Icon"
          className="reward-icon"
        />
        <span>Colourclub members earn up to</span>
        <span className="reward-points">56</span>
        <span>
          reward points when buy this item. <Link>Sign up or log in</Link>
        </span>
      </div>

      <div className="delivery-section">
        <div>
          <h4>DELIVERY</h4>
          <p>FREE DELIVERY ON ORDERS OVER $30</p>
        </div>
        <div>
          <h4>ESTIMATED DELIVERY DATE:</h4>
          <p>Jun 9 - Jun 13</p>
        </div>
      </div>
      <hr />
      <div className="afterpay-section">
        <h4>AFTER PAY</h4>
        <p>
          or 4 interest-free payments of $13.97 with
          <span className="info-icon">💲</span>
          <span className="info-icon">AfterPayℹ️</span>
        </p>
      </div>
      <hr />
      <div className="umf-section">
        <h4>UMF™ SCALE</h4>
        <div className="umf-scale">
          <span className="umf umf-10">UMF™ 10+</span>
          <span className="umf umf-15">UMF™ 15+</span>
          <span className="umf umf-20">UMF™ 20+</span>
          <span className="umf umf-24 active">UMF™ 24+</span>
          <span className="umf umf-26">UMF™ 26+</span>
          <span className="umf umf-28">UMF™ 28+</span>
          <span className="umf umf-30">UMF™ 30+</span>
        </div>
      </div>

      {/* Taste Profile */}
      <div className="taste-section">
        <h4>TASTE PROFILE</h4>
        <div className="taste-slider">
          <span>Clean & Intense</span>
          <input type="range" min="0" max="100" value="50" readOnly />
          <span>Bold & Intense</span>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

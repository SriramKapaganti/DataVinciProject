import React from "react";
import "./index.css";

const InfoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="overlay">
      <div className="modal">
        <h3>UMF and MGO</h3>
        <div className="section">
          <strong>UMF</strong> is the strength and purity rating of Manuka
          honey.
          <p style={{ margin: "8px 0" }}>
            <span style={{ color: "#ff5722" }}>10+</span>{" "}
            <span style={{ color: "#f44336" }}>15+</span>{" "}
            <span style={{ color: "#9c27b0" }}>20+</span>{" "}
            <span style={{ color: "#673ab7" }}>24+</span>{" "}
            <span style={{ color: "#03a9f4" }}>26+</span>{" "}
            <span style={{ color: "#4caf50" }}>28+</span>{" "}
            <span style={{ color: "#8bc34a" }}>30+</span>
          </p>
          <small>
            The higher the number, the greater the potency and rarity.
          </small>
        </div>
        <div className="section">
          <strong>MGO</strong> is the key natural compound that gives Manuka
          honey its antibacterial strength.
          <p style={{ margin: "8px 0" }}>
            <span style={{ color: "#ff9800" }}>263+</span>{" "}
            <span style={{ color: "#e91e63" }}>514+</span>{" "}
            <span style={{ color: "#9c27b0" }}>829+</span>{" "}
            <span style={{ color: "#673ab7" }}>1122+</span>{" "}
            <span style={{ color: "#03a9f4" }}>1282+</span>{" "}
            <span style={{ color: "#4caf50" }}>1450+</span>{" "}
            <span style={{ color: "#8bc34a" }}>1620+</span>
          </p>
          <small>
            The higher the number, the higher the antibacterial properties.
          </small>
        </div>
        <button onClick={onClose} className="closeBtn">
          Close
        </button>
      </div>
    </div>
  );
};

export default InfoModal;

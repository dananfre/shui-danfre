import { useState } from "react";

function InfoBox() {
  const [open, setOpen] = useState(false);

  return (
    <div className="info-container">
      <img
        src="/info_symbol.svg"
        alt="info"
        className="info-icon"
        onClick={() => setOpen(!open)}
      />

      {open && (
        <div className="info-box">
          <button className="close-btn" onClick={() => setOpen(false)}>✕</button>
          <h3>Om Shui</h3>
          <p>
            Meddelanden är sorterade på datum som default. För att sortera på användare, klicka på signaturen i ett meddelande. Redigera ett meddelande genom att klicka på pennan i meddelandet. Ta bort ett meddelande genom att klicka på soptunnan.
          </p>
        </div>
      )}
    </div>
  );
}

export default InfoBox;






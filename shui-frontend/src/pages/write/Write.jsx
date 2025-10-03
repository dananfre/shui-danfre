import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";

function Write() {
  const [username, setUsername] = useState("");
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const navigate = useNavigate();
  const { username: paramUsername, id: paramId } = useParams();

  // useEffect för att hantera redigeringsläge
  useEffect(() => {
    if (paramUsername && paramId) {
      setIsEditing(true);
      setStatus("Laddar meddelande...");

      const fetchMessage = async () => {
        try {
          const res = await axios.get(
            `https://4gz2p7yim4.execute-api.eu-north-1.amazonaws.com/messages/${paramUsername}/${paramId}`
          );

          const messageData = res.data;

          setUsername(messageData.pk || "");
          setText(messageData.text || "");
          setStatus("");
        } catch (error) {
          console.error(
            "Fel vid hämtning av meddelande för redigering:",
            error
          );
          setStatus("Kunde inte ladda meddelandet.");
          setIsEditing(false);
        }
      };

      fetchMessage();
    }
  }, [paramUsername, paramId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !text) {
      setStatus("Vänligen fyll i både användarnamn och meddelande.");
      return;
    }

    try {
      if (isEditing) {
        const url = `https://4gz2p7yim4.execute-api.eu-north-1.amazonaws.com/messages/${paramUsername}/${paramId}`;
        await axios.put(url, { text });
        setStatus("Meddelande uppdaterat!");
      } else {
        const url = `https://4gz2p7yim4.execute-api.eu-north-1.amazonaws.com/messages`;
        await axios.post(url, { username, text });
        setStatus("Meddelande publicerat!");
      }

      navigate("/");
    } catch (error) {
      console.error("Fel vid publicering:", error);
      setStatus("Misslyckades med att publicera meddelandet.");
    }
  };

  return (
    <div>
      <Link to="/">
        <img className="logo" src="/shui_logo.svg" alt="logo" />
      </Link>
      <div className="write-container">
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <textarea
              className="text-input"
              placeholder="Skriv ditt meddelande här..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>
          <div className="input-group">
            <input
              type="text"
              className="username-input"
              placeholder="Ditt användarnamn"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isEditing} // Förhindra att användarnamnet ändras vid redigering
            />
          </div>
          <button type="submit" className="submit-button">
            {isEditing ? "Uppdatera" : "Publicera"}
          </button>
        </form>
        {status && <p className="status-message">{status}</p>}
      </div>
    </div>
  );
}

export default Write;

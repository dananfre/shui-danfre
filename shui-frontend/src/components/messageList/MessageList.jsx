import { useState, useEffect } from "react";
import axios from "axios";
import Message from "../message/Message";
import { useParams } from "react-router-dom";

function MessageList() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { username } = useParams(); 

  useEffect(() => {
    async function fetchMessages() {
      try {
        
        const url = username
          ? `https://4gz2p7yim4.execute-api.eu-north-1.amazonaws.com/messages/${username}`
          : "https://4gz2p7yim4.execute-api.eu-north-1.amazonaws.com/messages";
          
        const res = await axios.get(url);
        setMessages(res.data);
        setLoading(false);

      } catch (error) {
        console.error("Fel vid hämtning av meddelanden:", error);
        setError(true);
        setLoading(false);
      }
    }
    fetchMessages();
  }, [username]);

  const handleDeleteMessage = async (username, id) => {
    try {
      await axios.delete(
        `https://4gz2p7yim4.execute-api.eu-north-1.amazonaws.com/messages/${username}/${id}`
      );
      setMessages(
        messages.filter(
          (msg) => msg.username !== username || msg.id !== id
        )
      );
    } catch (error) {
      console.error("Fel vid radering av meddelande:", error);
    }
  };

  if (loading) {
    return <div className="loading">Laddar meddelanden...</div>;
  }

  if (error) {
    return <div className="loading">Ett fel uppstod vid hämtning av meddelanden.</div>;
  }

  if (messages.length === 0) {
      return <div className="no-messages-found">Det finns inga meddelanden att visa</div>;
  }

  return (
    <section className="messages">
      <div className="message-list">
        {messages.map((message) => (
          <Message
            key={message.createdAt}
            message={message}
            onDelete={handleDeleteMessage}
          />
        ))}
      </div>
    </section>
  );
}

export default MessageList;

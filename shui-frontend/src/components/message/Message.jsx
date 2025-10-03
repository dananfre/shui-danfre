import { useNavigate } from "react-router-dom";

function Message({ message, onDelete }) {
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/write/${message.username}/${message.id}`);
  };

  const handleDelete = () => {
    onDelete(message.username, message.id);
  };

  const handleUserClick = () => {
    navigate(`/${message.username}`);
  };

  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString("sv-SE", options);
  };

  return (
    <div className="message-card">
      <div className="message-content">
        <small>{formatDate(message.createdAt)}</small>
        <p>{message.text}</p>
        <div className="message-bottom">
          <h3 onClick={handleUserClick} className="username-link">
            {message.username}
          </h3>
          <div className="message-actions">
            <button className="icon-btn" onClick={handleEdit}>
              <img
                src="/pen_symbol.svg"
                alt="update message"
              />
            </button>
            <button className="icon-btn" onClick={handleDelete}>
              <img
                src="/bin_symbol.svg"
                alt="delete message"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Message;

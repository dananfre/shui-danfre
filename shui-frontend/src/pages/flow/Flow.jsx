import MessageList from "../../components/messageList/MessageList";
import { Link } from "react-router-dom";
import InfoBox from "../../components/infoBox/InfoBox";

function Flow() {
  return (
    <div>
      <Link to="/">
        <img className="logo" src="/shui_logo.svg" alt="logo" />
      </Link>
      <MessageList />
      <Link to="/write">
        <img
          className="write-symbol-large"
          src="/pen_symbol.svg"
          alt="write new message"
        />
      </Link>
      <InfoBox />
    </div>
  );
}

export default Flow;

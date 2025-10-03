import { Link } from "react-router-dom";

function Empty() {
  return (
    <div>
      <Link to="/">
        <img className="logo" src="/shui_logo.svg" alt="logo" />
      </Link>
      <Link to="/write">
        <img
          className="write-symbol-large"
          src="/pen_symbol.svg"
          alt="write new message"
        />
      </Link>
    </div>
  );
}

export default Empty;

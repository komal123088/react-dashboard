import "./topbar.css";
import img from "../../assets/img/Avatar.png";
import { AiFillBell } from "react-icons/ai";
const Topbar = () => {
  return (
    <>
      <div className="topbar">
        <div className="logo-search">
          <input type="text" placeholder="Search" className="search-bar" />
        </div>

        <div className="topbar-right">
          <div className="language">
            <span>
              <AiFillBell />
            </span>
            <select>
              <option>English</option>
              <option>Urdu</option>
              <option>Turkey</option>
              <option>Spanish</option>
              <option>British</option>
              <option>Farsi</option>
            </select>
          </div>
          <div className="user">
            <img src={img} alt="" />
            <div>
              <div className="user-name">Komal Raza</div>
              <div className="user-role">Admin</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Topbar;

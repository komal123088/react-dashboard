import "./sidebar.css";
import {
  MdMenu,
  MdOutlineFavoriteBorder,
  MdOutlineContactPage,
} from "react-icons/md";
import {
  RiDashboard2Fill,
  RiStackLine,
  RiPriceTag3Line,
  RiCalendarTodoLine,
} from "react-icons/ri";
import { AiOutlineProduct } from "react-icons/ai";
import { TiMessages } from "react-icons/ti";
import { GrUnorderedList } from "react-icons/gr";
import { SlCalender } from "react-icons/sl";
import { PiInvoice } from "react-icons/pi";
import { SiElementary } from "react-icons/si";

import { useState } from "react";

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="menu-toggle" onClick={() => setOpen(!open)}>
        <MdMenu />
      </div>

      <div className={`sidebar ${open ? "active" : ""}`}>
        <div className="logos">
          <span className="logo">
            <strong style={{ color: "#4a6cf7" }}>Dash</strong>Stack
          </span>
        </div>

        <ul className="menu-section">
          <li className="menu-item active">
            <span>
              <RiDashboard2Fill />
            </span>
            Dashboard
          </li>
          <li className="menu-item">
            <span>
              <AiOutlineProduct />
            </span>
            Products
          </li>
          <li className="menu-item">
            <span>
              <MdOutlineFavoriteBorder />
            </span>
            Favorites
          </li>
          <li className="menu-item">
            <span>
              <TiMessages />
            </span>
            Inbox
          </li>
          <li className="menu-item">
            <span>
              <GrUnorderedList />
            </span>
            Order Lists
          </li>
          <li className="menu-item">
            <span>
              <RiStackLine />
            </span>
            Product Stock
          </li>
        </ul>

        <div className="menu-title">PAGES</div>

        <ul className="menu-section">
          <li className="menu-item">
            <span>
              <RiPriceTag3Line />
            </span>
            Pricing
          </li>
          <li className="menu-item">
            <span>
              <SlCalender />
            </span>
            Calender
          </li>
          <li className="menu-item">
            <span>
              <RiCalendarTodoLine />
            </span>
            To-Do
          </li>
          <li className="menu-item">
            <span>
              <MdOutlineContactPage />
            </span>
            Contact
          </li>
          <li className="menu-item">
            <span>
              <PiInvoice />
            </span>
            Invoice
          </li>
          <li className="menu-item">
            <span>
              <SiElementary />
            </span>
            UI Elements
          </li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;

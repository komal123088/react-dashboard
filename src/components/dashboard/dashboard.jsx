import "./dashboard.css";
import chart from "../../assets/img/Chart.png";
import { FaUser } from "react-icons/fa";
import { RiBox3Fill } from "react-icons/ri";
import { AiOutlineLineChart } from "react-icons/ai";
import { MdOutlineRestore } from "react-icons/md";
const Dashboard = () => {
  return (
    <>
      <div className="container">
        <div className="hdng">
          <h1>Dashboard</h1>
        </div>
        <div className="boxes">
          <div className="box">
            <div className="content">
              <div className="txt">
                <h3>Total User</h3>
                <h2>34342</h2>
              </div>
              <div className="img">
                <span>
                  <FaUser />
                </span>
              </div>
            </div>
            <p>
              <span>8.5% </span> Up from yesterday
            </p>
          </div>

          <div className="box">
            <div className="content">
              <div className="txt">
                <h3>Total User</h3>
                <h2>34342</h2>
              </div>
              <div className="img org">
                <span>
                  <RiBox3Fill />
                </span>
              </div>
            </div>
            <p>
              <span>8.5% </span> Up from yesterday
            </p>
          </div>

          <div className="box">
            <div className="content">
              <div className="txt">
                <h3>Total User</h3>
                <h2>34342</h2>
              </div>
              <div className="img green">
                <span>
                  <AiOutlineLineChart />
                </span>
              </div>
            </div>
            <p>
              <span>8.5% </span> Up from yesterday
            </p>
          </div>

          <div className="box">
            <div className="content">
              <div className="txt">
                <h3>Total User</h3>
                <h2>34342</h2>
              </div>
              <div className="img red">
                <span>
                  <MdOutlineRestore />
                </span>
              </div>
            </div>
            <p>
              <span>8.5% </span> Up from yesterday
            </p>
          </div>
        </div>

        <div className="chart">
          <h3>Sales Details</h3>
          <img src={chart} />
        </div>
      </div>
    </>
  );
};

export default Dashboard;

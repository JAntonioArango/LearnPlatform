import "./Trainings.css";
import "../breadcrumbs/Breadcrumbs.css";
import { useState } from "react";
import dayjs from "dayjs";
import Toaster from "../toaster/Toaster";
import MyDatePicker from "../datePicker/DatePicker";
import BasicTable from "../table/Table";
import { Link } from "react-router-dom";

function Trainings() {
  const [trainerName, setTrainerName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [fromDate, setFromDate] = useState(dayjs("2026-06-22"));
  const [toDate, setToDate] = useState(dayjs("2026-06-23"));

  return (
    <div className="trainings-page">
      <nav className="breadcrumb">
        <span className="breadcrumb-item">
          <Link to="/my-account" className="breadcrumb-link">
            My Account
          </Link>
          <span className="breadcrumb-separator">›</span>
        </span>
        <span className="breadcrumb-item">
          <span className="breadcrumb-current">Trainings</span>
        </span>
      </nav>

      <div className="trainings-header">
        <h1 className="trainings-title">Trainings</h1>
      </div>

      <div className="trainings-add">
        <Toaster />
      </div>

      <div className="trainings-search-section">
        <h2 className="trainings-search-title">Search Tranings</h2>
        <div className="trainings-search-form">
          <div className="textbox trainings-textbox">
            <span className="label">Trainer name</span>
            <input
              type="text"
              placeholder="First name"
              value={trainerName}
              onChange={(e) => setTrainerName(e.target.value)}
            />
          </div>
          <div className="textbox trainings-textbox">
            <span className="label">Specialization</span>
            <input
              type="text"
              placeholder="First name"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
            />
          </div>
          <div className="trainings-datepickers">
            <MyDatePicker
              label="From"
              value={fromDate}
              onChange={setFromDate}
            />
            <MyDatePicker label="To" value={toDate} onChange={setToDate} />
          </div>
        </div>
        <button className="btn-primary">Search</button>
      </div>

      <BasicTable title="My passed trainings" />
    </div>
  );
}

export default Trainings;

import "./AddTraining.css";
import "../breadcrumbs/Breadcrumbs.css";
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import MyDatePicker from "../datePicker/DatePicker";
import downArrowIcon from "../../assets/downArrowIcon.svg";
import dayjs from "dayjs";

const MOCK_TRAINERS = [
  { id: 1, name: "John Doe" },
  { id: 2, name: "Jerome Alero" },
  { id: 3, name: "J Crow" },
  { id: 4, name: "Anna Smith" },
];

const TRAINING_TYPES = [
  "Yoga",
  "Pilates",
  "Crossfit",
  "Cardio",
  "Strength",
  "Meditation",
];

function AddTraining() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState(dayjs());
  const [duration, setDuration] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");

  const [trainerSearch, setTrainerSearch] = useState("");
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  const filteredTrainers = MOCK_TRAINERS.filter((t) =>
    t.name.toLowerCase().includes(trainerSearch.toLowerCase()),
  );

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelectTrainer(trainer) {
    setSelectedTrainer(trainer);
    setTrainerSearch(trainer.name);
    setDropdownOpen(false);
  }

  function handleAdd() {
    navigate("/my-account/training", { state: { trainingAdded: true } });
  }

  return (
    <div className="add-training-page">
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      <nav className="breadcrumb">
        <span className="breadcrumb-item">
          <Link to="/my-account" className="breadcrumb-link">
            My Account
          </Link>
          <span className="breadcrumb-separator">›</span>
        </span>
        <span className="breadcrumb-item">
          <Link to="/my-account/training" className="breadcrumb-link">
            Trainings
          </Link>
          <span className="breadcrumb-separator">›</span>
        </span>
        <span className="breadcrumb-item">
          <span className="breadcrumb-current">Add training</span>
        </span>
      </nav>

      <div className="add-training-header">
        <h1 className="add-training-title">Add passed training</h1>
      </div>

      <div className="add-training-body">
        <div className="add-training-left">
          <h2 className="add-training-section-title">Training</h2>

          <div className="textbox">
            <label className="label">Name</label>
            <input
              type="text"
              placeholder="Enter item name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="add-training-datepicker">
            <label className="label">Traning start date</label>
            <MyDatePicker
              label=""
              value={startDate}
              onChange={(date) => setStartDate(date)}
            />
          </div>

          <div className="textbox">
            <label className="label">Duration</label>
            <input
              type="text"
              placeholder="Enter item name"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>

          <div className="dropdown">
            <label className="label">Type</label>
            <div className="dropdown-button">
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">Please select</option>
                {TRAINING_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <img
                src={downArrowIcon}
                alt="Dropdown Icon"
                className="dropdown-arrow"
              />
            </div>
          </div>

          <div className="add-training-textarea-wrapper">
            <label className="label">Description</label>
            <textarea
              className="add-training-textarea"
              placeholder="Enter item description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <div className="add-training-right">
          <div className="add-training-trainers" ref={dropdownRef}>
            <label className="label">Add trainers</label>

            <div className="trainers-search-wrapper">
              <input
                type="text"
                className="trainers-search-input"
                placeholder="Search trainers"
                value={trainerSearch}
                onChange={(e) => {
                  setTrainerSearch(e.target.value);
                  setSelectedTrainer(null);
                  setDropdownOpen(true);
                }}
                onFocus={() => setDropdownOpen(true)}
              />
              <img
                src={downArrowIcon}
                alt="Toggle"
                className="trainers-search-arrow"
                onClick={() => setDropdownOpen((o) => !o)}
              />
            </div>

            {dropdownOpen && (
              <ul className="trainers-dropdown-list">
                {filteredTrainers.length > 0 ? (
                  filteredTrainers.map((trainer) => (
                    <li
                      key={trainer.id}
                      className="trainers-dropdown-item"
                      onClick={() => handleSelectTrainer(trainer)}
                    >
                      <span
                        className={`trainers-radio ${
                          selectedTrainer?.id === trainer.id
                            ? "trainers-radio--selected"
                            : ""
                        }`}
                      />
                      <span className="trainers-dropdown-name">
                        {trainer.name}
                      </span>
                    </li>
                  ))
                ) : (
                  <li className="trainers-dropdown-empty">No trainers found</li>
                )}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="add-training-footer">
        <Link to="/my-account/training" className="add-training-cancel">
          Cancel
        </Link>
        <button className="btn-primary" onClick={handleAdd}>
          Add
        </button>
      </div>
    </div>
  );
}

export default AddTraining;

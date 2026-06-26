import "./Trainings.css";
import "../breadcrumbs/Breadcrumbs.css";
import { useSelector, useDispatch } from "react-redux";
import { setFilters } from "../../store/trainingsSlice";
import dayjs from "dayjs";
import MyDatePicker from "../datePicker/DatePicker";
import BasicTable from "../table/Table";
import { Link, useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { useEffect } from "react";

function Trainings() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { trainerName, specialization, fromDate, toDate } = useSelector(
    (state) => state.trainings,
  );

  useEffect(() => {
    if (location.state?.trainingAdded) {
      toast.success("Training added!");
    }
  }, []);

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
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
        <Link to="/my-account/training/add" className="btn-secondary">
          Add training
        </Link>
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
              onChange={(e) =>
                dispatch(setFilters({ trainerName: e.target.value }))
              }
            />
          </div>
          <div className="textbox trainings-textbox">
            <span className="label">Specialization</span>
            <input
              type="text"
              placeholder="First name"
              value={specialization}
              onChange={(e) =>
                dispatch(setFilters({ specialization: e.target.value }))
              }
            />
          </div>
          <div className="trainings-datepickers">
            <MyDatePicker
              label="From"
              value={dayjs(fromDate)}
              onChange={(date) =>
                dispatch(setFilters({ fromDate: date.toISOString() }))
              }
            />
            <MyDatePicker
              label="To"
              value={dayjs(toDate)}
              onChange={(date) =>
                dispatch(setFilters({ toDate: date.toISOString() }))
              }
            />
          </div>
        </div>
        <button className="btn-primary">Search</button>
      </div>

      <BasicTable title="My passed trainings" />
    </div>
  );
}

export default Trainings;

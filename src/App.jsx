import { Routes, Route } from "react-router-dom";
import "./App.css";
import Layout from "./components/layout/Layout";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import JoinUsPage from "./pages/JoinUsPage";
import BlogPage from "./pages/BlogPage";
import AboutUsPage from "./pages/AboutUsPage";
import MyAccountPage from "./pages/MyAccountPage";
import RegistrationStudentPage from "./pages/RegistrationStudentPage";
import RegistrationTrainerPage from "./pages/RegistrationTrainerPage";
import RegistrationStudentVerificationPage from "./pages/RegistrationStudentVerificationPage";
import RegistrationTrainerVerificationPage from "./pages/RegistrationTrainerVerificationPage";
import RegistrationConfirmationPage from "./pages/RegistrationConfirmationPage";
import TrainingPage from "./pages/TrainingPage";
import AddTrainingPage from "./pages/AddTrainingPage";
import SecurityPage from "./pages/SecurityPage";
import DeleteAccountPage from "./pages/DeleteAccountPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/join-us" element={<JoinUsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/my-account" element={<MyAccountPage />} />
          <Route path="/my-account/training" element={<TrainingPage />} />
          <Route path="/my-account/training/add" element={<AddTrainingPage />} />
          <Route path="/my-account/security" element={<SecurityPage />} />
          <Route path="/my-account/delete" element={<DeleteAccountPage />} />
          <Route path="/join-us/register-student" element={<RegistrationStudentPage />} />
          <Route path="/join-us/register-student/verification" element={<RegistrationStudentVerificationPage />} />
          <Route path="/join-us/register-trainer" element={<RegistrationTrainerPage />} />
          <Route path="/join-us/register-trainer/verification" element={<RegistrationTrainerVerificationPage />} />
          <Route path="/registration-confirmation" element={<RegistrationConfirmationPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </LocalizationProvider>
  );
}

export default App;

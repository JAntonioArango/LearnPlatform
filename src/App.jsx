import "./App.css";
import HeaderBar from "./components/Header"
import LoginForm from "./components/LoginForm";
import RegistrationTrainer from "./components/RegistrationTrainer";
import RegistrationStudent from "./components/RegistrationStudent";
import 'react-toastify/dist/ReactToastify.css';
import Toaster from "./components/Toaster";
import FooterBar from "./components/Footer";
import StudentCard from "./components/JoinUsStudent";
import TrainerCard from "./components/JoinUsTrainer";
import Box1 from "./components/Box1";
import Box2 from "./components/Box2";
import Box3 from "./components/Box3";
import Table from "./components/Table";
import Breadcrumbs from "./components/Breadcrumbs";
import BasicModal from "./components/Modal-box";
import ProfileMenu from "./components/Mini-profile";
import MyAccount from "./components/MyAccountList";

function App(props) {
  return (
    <>
      <div>
        <HeaderBar />
        <Breadcrumbs />
        <LoginForm />
        <StudentCard />
        <TrainerCard />
        <RegistrationTrainer />
        <RegistrationStudent />
        <Toaster/>
        <div className="boxes">
          <Box1 />
          <Box2 />
          <Box3 />
        </div>
        <BasicModal />
        <ProfileMenu />
        <MyAccount />
        <Table />
        <FooterBar />

      </div>

    </>
  );
}

export default App;
import "./App.css";
import { ButtonPrime, ButtonSecondary, ButtonImportant }  from "./components/Button";
import LoginForm from "./components/LoginForm";
import RegistrationForm from "./components/RegistrationForm";
import 'react-toastify/dist/ReactToastify.css';
import Toaster from "./components/Toaster";
   



function App(props) {
  return (
    <>
      <div>
        <LoginForm />
        <RegistrationForm />
        <ButtonPrime/>
        <ButtonSecondary/>
        <ButtonImportant/>
        
        <Toaster/>

      </div>
    </>
  );
}

export default App;
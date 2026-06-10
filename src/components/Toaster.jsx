import { ToastContainer, toast } from 'react-toastify';

const Toaster = () => {

const notify = () => toast.success("Training added!");

return (
    <div>
    <button onClick={notify}>Toaster</button>
      <ToastContainer 
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition="bounce"
      />
    </div>
   );
};

export default Toaster;

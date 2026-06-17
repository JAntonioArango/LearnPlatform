import { ToastContainer, toast} from 'react-toastify';

const Toaster = () => {

const notify = () => toast.success("Training added!");

return (
    <div>
    <button onClick={notify} className="btn-secondary">Add training</button>
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        theme="colored"
      />
    </div>
   );
};

export default Toaster;

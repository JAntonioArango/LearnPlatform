import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { deleteAccount, logout } from "../store/authSlice";
import ModalBox from "../components/modalBox/ModalBox";

function DeleteAccountPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { profile, loading } = useSelector((state) => state.auth);

  async function handleConfirm() {
    const result = await dispatch(deleteAccount(profile.username));
    if (deleteAccount.fulfilled.match(result)) {
      dispatch(logout());
      navigate("/login");
    }
  }

  function handleCancel() {
    navigate("/my-account");
  }

  return (
    <ModalBox
      open={true}
      onConfirm={handleConfirm}
      onCancel={handleCancel}
      loading={loading}
    />
  );
}

export default DeleteAccountPage;

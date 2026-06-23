import "./ModalBox.css";
import { useState } from "react";
import Modal from "@mui/material/Modal";

export default function BasicModal() {
  const [open, setOpen] = useState(false);

  return (
    <div className="modal-trigger">
      <button className="btn-important" onClick={() => setOpen(true)}>
        Open modal
      </button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <div className="modal-box">
          <button className="modal-close" onClick={() => setOpen(false)}>
            &#x2715;
          </button>
          <h2 className="modal-title">Profile Deletion Confirmation</h2>
          <p className="modal-body">
            We're truly sorry to see you go. Before you proceed with deleting
            your profile, we want you to know that this action is permanent and
            irreversible. You'll lose access to all your account information,
            course progress, certificates, and any learning communities you're a
            part of.
          </p>
          <p className="modal-body">
            If there's anything we can do to improve your experience or if you
            need assistance with any issues you've encountered, please reach out
            to our support team. We're always here to help.
          </p>
          <p className="modal-body">
            If you still wish to delete your account, please click on the
            'Confirm' button below.
          </p>
          <div className="modal-actions">
            <button className="btn-secondary" onClick={() => setOpen(false)}>
              Cancel
            </button>
            <button className="btn-important">Confirm</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

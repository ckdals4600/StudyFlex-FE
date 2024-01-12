import React from "react";
import Modal from "react-modal";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
    borderRadius: "15px",
    padding: "20px 0",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "white"
  },
};

function AlertModal({ isOpen, closeModal, goToPage, message }) {
  const handleModalClose = () => {
    closeModal();
    goToPage();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={handleModalClose}
      style={customStyles}
      contentLabel="Example Modal"
    >
      <h2 className="text-3xl my-10 px-32 ">{message}</h2>
      <div className="h-0.5 bg-black w-full"></div>
      <button
        onClick={handleModalClose}
        className="text-2xl text-blue-500 mt-5"
      >
        확인
      </button>
    </Modal>
  );
}

export default AlertModal;

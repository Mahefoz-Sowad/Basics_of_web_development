const params = new URLSearchParams(window.location.search);
const requestedBoat = params.get("boat");
const boatSelect = document.getElementById("boat");

if (requestedBoat && boatSelect) {
  const match = Array.from(boatSelect.options).find(
    (option) => option.value === requestedBoat
  );
  if (match) {
    boatSelect.value = requestedBoat;
  }
}

const inquiryForm = document.querySelector(".inquiry-form");
const modal = document.getElementById("thank-you-modal");
const closeModalBtn = document.getElementById("close-modal-btn");

if (inquiryForm && modal && closeModalBtn) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    modal.showModal();
    inquiryForm.reset();
  });

  closeModalBtn.addEventListener("click", () => {
    modal.close();
  });
}
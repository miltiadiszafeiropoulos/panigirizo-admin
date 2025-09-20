import Swal from "sweetalert2";

/* Create a dynamic SweetAlert2 instance based on the current theme. */
export function createGlobalSwal(theme) {
  return Swal.mixin({
    background: theme.global.blue,
    color: theme.global.black,

    // 1. turn off the default button styling
    buttonsStyling: false,

    // 2. hook up your own classes
    customClass: {
      cancelButton: "swal2-cancel-button",
      confirmButton: "swal2-confirm-button",
    },

    didOpen: (popup) => {
      popup.style.boxShadow = `0 0 8px 1px ${theme.global.blue}`;
      popup.style.borderRadius = "23px";
      // Make sure the overlay/container is above your modal
      const container = popup.closest(".swal2-container");
      if (container) container.style.zIndex = "100000"; // higher than 99999
    },
  });
}

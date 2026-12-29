import Swal from 'sweetalert2';
import toast from 'react-hot-toast';

const SWAL_BASE = {
  background: '#FFFFFF',
  color: '#0B0F17',
  customClass: {
    popup: 'abhikarm-swal',
    confirmButton: 'abhikarm-swal-confirm',
    cancelButton: 'abhikarm-swal-cancel',
  },
};

export function showSuccessAlert(title, text) {
  return Swal.fire({
    ...SWAL_BASE,
    icon: 'success',
    iconColor: '#B4834E',
    title,
    text,
    confirmButtonText: 'Continue',
  });
}

export function showTimedSuccessAlert(title, text, timer = 1300) {
  return Swal.fire({
    ...SWAL_BASE,
    icon: 'success',
    iconColor: '#B4834E',
    title,
    text,
    showConfirmButton: false,
    timer,
    timerProgressBar: true,
    allowOutsideClick: false,
  });
}

export function showErrorAlert(title, text) {
  return Swal.fire({
    ...SWAL_BASE,
    icon: 'error',
    iconColor: '#B91C1C',
    title,
    text,
    confirmButtonText: 'Okay',
  });
}

export async function showConfirmAlert({
  title = 'Are you sure?',
  text = 'Please confirm this action.',
  confirmText = 'Yes, continue',
  cancelText = 'Cancel',
  icon = 'warning',
}) {
  const result = await Swal.fire({
    ...SWAL_BASE,
    icon,
    iconColor: '#B4834E',
    title,
    text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    reverseButtons: true,
  });
  return result.isConfirmed;
}

export const adminToast = {
  success: (msg) =>
    toast.success(msg, {
      style: {
        background: '#0B0F17',
        color: '#F7F6F2',
        border: '1px solid #B4834E',
        fontSize: '13px',
      },
      iconTheme: { primary: '#B4834E', secondary: '#0B0F17' },
    }),
  error: (msg) =>
    toast.error(msg, {
      style: {
        background: '#0B0F17',
        color: '#F7F6F2',
        border: '1px solid #EF4444',
        fontSize: '13px',
      },
    }),
  info: (msg) =>
    toast(msg, {
      style: {
        background: '#FFFFFF',
        color: '#0B0F17',
        border: '1px solid #D8D3C8',
        fontSize: '13px',
      },
    }),
};

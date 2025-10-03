// app/utils/toastHelper.ts
import toast from "react-hot-toast";

export function withToast<T>(promise: Promise<T>, messages: { loading: string; success: string; error: string }) {
  const toastId = toast.loading(messages.loading);

  return promise
    .then((data) => {
      toast.success(messages.success, { id: toastId });
      return data;
    })
    .catch((err) => {
      toast.error(err.message || messages.error, { id: toastId });
      throw err;
    });
}

export function showValidationErrors(errors: Record<string, any>) {
  Object.values(errors).forEach((err: any) => {
    if (err?.message) {
      toast.error(err.message);
    }
  });
}
"use client";

type ToastItem = {
  id: number;
  message: string;
};

type ToastProps = {
  toasts: ToastItem[];
};

export default function Toast({ toasts }: ToastProps) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex w-[280px] flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="animate-fadeInUp rounded-full bg-linear-to-r from-green-600 to-gold px-4 py-2 text-sm font-medium text-warmwhite shadow-lg"
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}

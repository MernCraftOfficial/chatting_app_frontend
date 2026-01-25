import { ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";
import { LoaderCircle } from "lucide-react";

function OuterLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col justify-center gap-5 items-center p-3 text-center rounded-md border h-[calc(100dvh-160px)]">
      {children}
    </div>
  );
}

export function Error({ message }: { message: string }) {
  return (
    <OuterLayout>
      <p className="error">{message}</p>
    </OuterLayout>
  );
}

export function Loader({ size }: { size?: number }) {
  return <LoaderCircle {...(size ? { size } : {})} className="animate-spin" />;
}

export function EyeButton({
  visible,
  setVisible,
}: {
  visible: boolean;
  setVisible: Function;
}) {
  if (visible) {
    return (
      <EyeOff
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        size={20}
        onClick={() => setVisible(false)}
      />
    );
  }

  return (
    <Eye
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
      size={20}
      onClick={() => setVisible(true)}
    />
  );
}

export function ErrorMessage({ error }: { error: string }) {
  return <p className="text-red-500 text-center w-full py-2">{error}</p>;
}

export function BackDrop() {
  return <section className="w-screen h-screen bg-transparent fixed"></section>;
}

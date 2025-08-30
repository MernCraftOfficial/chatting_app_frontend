import { ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";

function OuterLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col justify-center gap-5 items-center p-3 text-center rounded-md border h-[calc(100vh-160px)]">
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

export function Loader() {
  return (
    <OuterLayout>
      <p className="loader">Loading...</p>
    </OuterLayout>
  );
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

import { ReactNode } from "react";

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

import { useQuery } from "@/contexts/queryContext";
import { Loader } from "./common";

export function FullPageLoader() {
  const { loading } = useQuery();

  return (
    <section
      className={`${loading ? "flex" : "hidden"} full-page-loader w-[100dvw] h-[100dvh] fixed z-50 opacity-70 flex-col justify-center items-center bg-background`}
    >
      <Loader size={100} />
    </section>
  );
}

"use client";
import { useQuery } from "@/contexts/queryContext";
import { Loader } from "./common";

export function FullPageLoader() {
  const { fullPageLoading } = useQuery();

  return (
    <section
      className={`${fullPageLoading ? "flex" : "hidden"} full-page-loader w-[100dvw] h-[100dvh] fixed top-0 z-50 opacity-70 flex-col justify-center items-center bg-background`}
    >
      <Loader size={100} />
    </section>
  );
}

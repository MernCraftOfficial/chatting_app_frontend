import NavbarSkeleton from "@/components/skeleton/navbarSkeleton";
import FooterSkeleton from "@/components/skeleton/footerSkeleton";
import {
  BorderSkeleton,
  InputSkeleton,
  Skeleton,
  ButtonSkeleton,
} from "@/components/ui/skeleton";

export default function SigninSkeleton() {
  return (
    <>
      <NavbarSkeleton />
      <BorderSkeleton className="flex flex-col h-max items-center justify-center px-4 py-10 gap-5">
        <div className="flex flex-col justify-center items-start gap-1">
          <Skeleton className="w-40" />
          <Skeleton className="w-96" />
        </div>

        {Array.from({ length: 2 }).map(function (val, index) {
          return (
            <div
              key={index}
              className="flex flex-col justify-center items-start gap-1"
            >
              <Skeleton className="w-32" />
              <InputSkeleton />
            </div>
          );
        })}

        <ButtonSkeleton />
        <Skeleton className="w-96" repeat={2} />
      </BorderSkeleton>
      <FooterSkeleton />
    </>
  );
}

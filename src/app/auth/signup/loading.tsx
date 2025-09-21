import FooterSkeleton from "@/components/skeleton/footerSkeleton";
import NavbarSkeleton from "@/components/skeleton/navbarSkeleton";
import {
  Skeleton,
  InputSkeleton,
  BorderSkeleton,
  ButtonSkeleton,
} from "@/components/ui/skeleton";
export default function SignupSkeleton() {
  return (
    <>
      <NavbarSkeleton />
      <BorderSkeleton className="flex flex-col h-max items-center justify-center px-4 py-10 gap-5">
        <div className="flex flex-col justify-center items-start gap-1">
          <Skeleton className="w-40" />
          <Skeleton className="w-96" />
        </div>

        {Array.from({ length: 4 }).map(function (val, index) {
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
        <Skeleton className="w-96" />
      </BorderSkeleton>
      <FooterSkeleton />
    </>
  );
}

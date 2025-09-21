import { BorderSkeleton, Skeleton } from "@/components/ui/skeleton";

export default function NavbarSkeleton() {
  return (
    <BorderSkeleton className="h-[56px] gap-2 px-3 pb-0 absolute top-0 mt-2 w-full flex items-center">
      <ul className="flex justify-between items-center w-[inherit]">
        <Skeleton className="h-10 w-10 rounded-md" />
        <li className="flex justify-center items-center gap-2">
          <Skeleton className="h-10 w-10 rounded-md" />
          <Skeleton className="h-10 w-10 rounded-full" />
        </li>
      </ul>
    </BorderSkeleton>
  );
}

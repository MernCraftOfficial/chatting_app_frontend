import { BorderSkeleton, Skeleton } from "@/components/ui/skeleton";
export default function FooterSkeleton() {
  return (
    <BorderSkeleton className="h-[56px] gap-2 px-3 pb-0 absolute bottom-0 mb-2 w-full flex items-center">
      <Skeleton />
    </BorderSkeleton>
  );
}

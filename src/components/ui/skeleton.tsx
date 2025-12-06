import { cn } from "@/lib/utils";
interface SkeletonInterface extends React.HTMLAttributes<HTMLDivElement> {
  repeat?: number;
}

function Skeleton({ className, repeat = 1, ...props }: SkeletonInterface) {
  return Array.from({ length: repeat }).map(function (_, index) {
    return (
      <div
        key={index}
        className={cn(
          "animate-pulse rounded-md bg-muted w-full h-5",
          className
        )}
        {...props}
      />
    );
  });
}

function BorderSkeleton({
  className,
  repeat = 1,
  ...props
}: SkeletonInterface) {
  return Array.from({ length: repeat }).map(function (val, index) {
    return (
      <div
        key={index}
        className={cn(
          "animate-pulse rounded-md bg-transparent border-2 border-muted",
          className
        )}
        {...props}
      />
    );
  });
}

function InputSkeleton({ className, repeat = 1, ...props }: SkeletonInterface) {
  return Array.from({ length: repeat }).map(function (_, index) {
    return (
      <div
        key={index}
        className={cn("animate-pulse rounded-md bg-muted w-96 h-10", className)}
        {...props}
      />
    );
  });
}

function ButtonSkeleton({
  className,
  repeat = 1,
  ...props
}: SkeletonInterface) {
  return Array.from({ length: repeat }).map(function (_, index) {
    return (
      <div
        key={index}
        className={cn("animate-pulse rounded-md bg-muted w-96 h-10", className)}
        {...props}
      />
    );
  });
}

export { Skeleton, BorderSkeleton, InputSkeleton, ButtonSkeleton };

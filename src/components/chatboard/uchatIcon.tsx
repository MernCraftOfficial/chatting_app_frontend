import Link from "next/link";

export function UChatIcon() {
  return <UChatText />;
}
export function UChatText() {
  return (
    <Link href="/" className=" text-2xl font-extrabold text-tertiary">
      UChat
    </Link>
  );
}

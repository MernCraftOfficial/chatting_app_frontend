import Link from "next/link";

export function UChatIcon() {
  return <UChatLink />;
}

function UChatLink() {
  return (
    <Link href="/" className=" text-2xl font-extrabold text-tertiary">
      UChat
    </Link>
  );
}

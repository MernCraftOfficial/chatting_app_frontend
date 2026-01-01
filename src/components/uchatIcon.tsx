import Link from "next/link";
import { usePathname } from "next/navigation";
export function UChatIcon() {
  const path = usePathname();
  return <UChatLink {...getBrand(path)} />;
}

function UChatLink({ name, href }: { name: string; href: string }) {
  return (
    <Link
      href={href}
      className="text-2xl font-extrabold flex justify-center items-center"
    >
      {name}
    </Link>
  );
}

function getBrand(path: string) {
  let brand = { name: "U", href: "/" };
  switch (path) {
    case "/uchat":
      brand = { name: "Uchat", href: "/" };
      break;
  }
  return brand;
}

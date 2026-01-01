import { NavBar } from "@/components/navbar";

export default function Home() {
  return (
    <>
      <NavBar signinButton={true} />
      <main>
        <section className="flex min-h-screen flex-col items-center justify-between p-24">
          index page open for all
        </section>
      </main>
    </>
  );
}

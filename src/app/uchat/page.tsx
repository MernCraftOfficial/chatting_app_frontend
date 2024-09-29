import { ChatArea } from "@/components/chatboard/chatArea";
import { TabList } from "@/components/chatboard/tabList";
import { ThemeToggleButton } from "@/components/themeProvider";

export default function UChat() {
  return (
    <main className="grid grid-cols-1 md:grid-cols-12 p-2 gap-2 h-[calc(100vh-64px)] fixed top-[48px] w-full">
      <section className="md:col-span-4 lg:col-span-3 flex flex-col gap-2">
        <TabList />
      </section>
      <section className="hidden md:col-span-8 lg:col-span-9 md:flex flex-col border-collapse h-[inherit] border rounded-md">
        <ChatArea />
      </section>
    </main>
  );
}

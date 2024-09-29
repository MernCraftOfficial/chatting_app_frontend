import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FriendsList } from "./friends";
import { GroupsList } from "./groups";

export function TabList() {
  return (
    <Tabs defaultValue="members">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="members">Friends</TabsTrigger>
        <TabsTrigger value="groups">Groups</TabsTrigger>
      </TabsList>
      <TabsContent value="members">
        <FriendsList />
      </TabsContent>
      <TabsContent value="groups">
        <GroupsList />
      </TabsContent>
    </Tabs>
  );
}

"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FriendsList } from "./friends";
import { GroupsList } from "./groups";
import { SearchInput } from "./search";
import { useState } from "react";
import { User, Users } from "lucide-react";

export function TabList() {
  const [activeTab, setActiveTab] = useState<string>("friends");
  return (
    <>
      <Tabs
        defaultValue={activeTab}
        onValueChange={(value) => setActiveTab(value)}
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="friends">
            <User size={20} />
          </TabsTrigger>
          <TabsTrigger value="groups">
            <Users size={20} />
          </TabsTrigger>
        </TabsList>
        <SearchInput activeTab={activeTab} />
        <TabsContent value="friends">
          <FriendsList />
        </TabsContent>
        <TabsContent value="groups">
          <GroupsList />
        </TabsContent>
      </Tabs>
    </>
  );
}

"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FriendsList } from "./friends";
import { GroupsList } from "./groups";
import { SearchInput } from "./search";
import { useState } from "react";

export function TabList() {
  const [activeTab, setActiveTab] = useState<string>("friends");
  const tab1 = process.env.TAB1;
  const tab2 = process.env.TAB2;
  return (
    <>
      <Tabs
        defaultValue={activeTab}
        onValueChange={(value) => setActiveTab(value)}
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="friends">Friends</TabsTrigger>
          <TabsTrigger value="groups">Groups</TabsTrigger>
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

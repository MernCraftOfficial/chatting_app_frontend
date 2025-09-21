"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FriendsList } from "./friends";
import { GroupsList } from "./groups";
import { SearchInput } from "./search";
import { useState } from "react";
import { User, Users } from "lucide-react";

export function TabList() {
  const [activeTab, setActiveTab] = useState<string>("friends");
  const tabValues = [
    { value: "friends", content: <FriendsList />, icon: <User size={20} /> },
    { value: "groups", content: <GroupsList />, icon: <Users size={20} /> },
  ];

  return (
    <>
      <Tabs
        defaultValue={activeTab}
        onValueChange={(value) => setActiveTab(value)}
      >
        <TabsList className={`grid w-full grid-cols-2`}>
          {tabValues.map(function ({ value, icon }, index) {
            return (
              <TabsTrigger id={value} key={value + index} value={value}>
                {icon}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <SearchInput activeTab={activeTab} />
        {tabValues.map(function ({ value, content }, index) {
          return (
            <TabsContent id={value + "Content"} value={value}>
              {content}
            </TabsContent>
          );
        })}
      </Tabs>
    </>
  );
}

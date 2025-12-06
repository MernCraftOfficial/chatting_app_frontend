"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FriendsList } from "./friends";
import { GroupsList } from "./groups";
import { SearchInput } from "./search";
import { useLayoutEffect, useMemo, useState } from "react";
import { User, Users } from "lucide-react";

export function TabList() {
  const [activeTab, setActiveTab] = useState<string>("");
  const tabValues = useMemo(
    () => [
      { value: "friends", content: <FriendsList />, icon: <User size={20} /> },
      { value: "groups", content: <GroupsList />, icon: <Users size={20} /> },
    ],
    []
  );

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    window.history.replaceState(null, "", `#${value}`);
  };

  useLayoutEffect(() => {
    let hash = window?.location?.hash;
    hash = hash.substring(1);
    const tab = tabValues?.filter((tabObj) => {
      return tabObj.value === hash;
    });

    if (tab?.length != 0) {
      setActiveTab(hash);
    } else {
      handleTabChange("friends");
    }
  }, [tabValues]);

  return (
    <>
      <Tabs value={activeTab} onValueChange={handleTabChange}>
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
            <TabsContent
              key={index + value}
              id={value + "Content"}
              value={value}
            >
              {content}
            </TabsContent>
          );
        })}
      </Tabs>
    </>
  );
}

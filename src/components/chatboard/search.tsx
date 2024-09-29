"use client";

import { useState } from "react";
import { Input } from "../ui/input";

export function SearchInput({ tab }: { tab: string }) {
  const [search, setSearch] = useState("");
  const [userList, setUserList] = useState<any>([]);
  const serverRoot = process.env.NEXT_PUBLIC_SERVER_ROOT;

  const handleSearchUser = () => {
    const controller = new AbortController();
    const signal = controller.signal;

    fetch(`${serverRoot}/${tab}?search=${search}`, {
      signal: signal,
    })
      .then((response) => response.json())
      .then((response) => {
        setUserList(response.user);
        // handle success
      });

    return () => {
      // cancel the request before component unmounts
      controller.abort();
    };
  };

  return (
    <div className="relative my-2">
      <Input
        type="text"
        placeholder={`search ${tab}`}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyUp={(e) => {
          if (e.key === "Enter") {
            handleSearchUser();
          }
        }}
      />
    </div>
  );
}

function SearchResults() {
  return <>Search Value</>;
}

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { toolById } from "@/lib/qubit-tools.js";
import { groupOf } from "@/lib/qubit-tools-groups.js";

// Where the page the visitor is on sits: its kind of tool and its group. A kind's own address says it, and a plain tool's
// kind is in the list the browser already has. A tool made from a list is not in it, so its page says which kind it is
// in `data-tool-cat` and that is read once the page is there.
export function useHere() {
  const pathname = usePathname() || "";
  const last = pathname.split("/").filter(Boolean).at(-1) || "";
  const [pageCat, setPageCat] = useState("");
  useEffect(() => { setPageCat(document.querySelector("[data-tool-cat]")?.dataset.toolCat || ""); }, [pathname]);
  const cat = groupOf(last) ? last : toolById(last)?.cat || pageCat;
  return { cat, group: groupOf(cat), atHome: pathname === "/" };
}

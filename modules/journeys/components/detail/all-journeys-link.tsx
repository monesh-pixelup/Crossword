"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type MouseEvent, type ReactNode, useEffect } from "react";
import { TextLink } from "@/components/ui/text-link";
import { forgetList, openedFromList } from "../hub/journey-link";

/**
 * A click on a journey page's link to the hub. When the reader opened this journey from the hub's list in this tab, it
 * goes back in the browser's history, as the back button would, so the list returns with their filters (which the hub
 * keeps in its address) and at their place in it (which the browser keeps). Any other way in, the link opens the list
 * afresh.
 */
function useBackToList() {
  const router = useRouter();
  const path = usePathname();
  // A journey opened from this one's related journeys leads to the list afresh: the page before it isn't the list.
  useEffect(() => {
    if (!openedFromList(path)) forgetList();
  }, [path]);
  return (e: MouseEvent<HTMLAnchorElement>) => {
    const plain = e.button === 0 && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);
    if (!plain || !openedFromList(path)) return;
    e.preventDefault();
    router.back();
  };
}

/** The "All journeys" link beside BOOK A DEMO (see useBackToList). */
export function AllJourneysLink({ children }: { children: ReactNode }) {
  const back = useBackToList();
  return (
    <TextLink href="/journeys" onClick={back}>
      {children}
    </TextLink>
  );
}

/** The Journeys crumb (see useBackToList). */
export function ListCrumb({ className, children }: { className: string; children: ReactNode }) {
  const back = useBackToList();
  return (
    <Link href="/journeys" className={className} onClick={back}>
      {children}
    </Link>
  );
}

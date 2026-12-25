"use client";

import { useSyncExternalStore } from "react";
import { yearsOfExperience } from "@/lib/experience";

const subscribe = () => () => {};
const now = () => yearsOfExperience(new Date());
/** Matches the exported HTML during hydration. React then swaps in the visitor's own date. */
const atBuild = () => yearsOfExperience(new Date(process.env.BUILD_TIME!));

/** Whole years since the first job, by the visitor's clock. Renders as "6+". */
export function YearsCount() {
  return <>{useSyncExternalStore(subscribe, now, atBuild)}+</>;
}

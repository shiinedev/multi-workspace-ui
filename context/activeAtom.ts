import { Workspace } from "@/types/navigation";
import { atomWithStorage } from "jotai/utils";

export const activeWorksapceAtom = atomWithStorage<Workspace>(
  "activeWorkspaceType",
  {
    type: "personal",
    organization: null,
  },
);

import { unstable_rethrow } from "next/navigation";

/** Runs an admin action and returns its error message, or null. A request that never gets a proper
 *  answer (blocked, offline, server restart) also becomes a message instead of crashing the page. */
export async function tryAction(action: () => Promise<string | null>): Promise<string | null> {
  try {
    return await action();
  } catch (e) {
    unstable_rethrow(e); // an expired login redirects to the login page by throwing
    return "This may not have saved. Refresh the page and try again.";
  }
}

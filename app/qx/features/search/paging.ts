import { ref } from "vue";
import { SEARCH_MAX_OFFSET, SEARCH_PAGE } from "~/qx/qxp2/protocol";

/** Whether another page can exist: this one was full and the core's offset bound is not reached. */
export function hasMore(shown: number, pageSize: number): boolean {
  return pageSize >= SEARCH_PAGE && shown < SEARCH_MAX_OFFSET;
}

/** A message the open conversation should show: the list scrolls to it once it holds it (see `revealMessage`). */
export const jumpTarget = ref<string | null>(null);

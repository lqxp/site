<script setup lang="ts">
/**
 * The logged-in frame for every window class (breakpoints 600 / 840 / 1200):
 * the bar and one pane on phones; from 600 px the side (PlaceRail); from
 * 840 px the list pane beside the page; from 1200 px an optional info pane.
 * `tint` is the colour of the open chat: the page takes it, and from 840 px
 * its row in the list runs into it; `state` is what the page stands on
 * instead when the chat's key changed or it is blocked. `ground` names the sheet the list ends
 * on when it is a pile of sheets (nobody to talk to yet): the bar's tab takes
 * its colour, and the pile takes both columns. The panes are landmarks that
 * F6 cycles through; the window-wide shortcuts come out as events
 * (appFrame.ts).
 */
import { onBeforeUnmount, onMounted, ref, useSlots } from "vue";
import Fab from "~/qx/ui/m3/Fab.vue";
import MaterialSymbol from "~/qx/ui/icons/MaterialSymbol.vue";
import { editSquare as writeNew } from "~/qx/ui/icons/symbols";
import { add, call as callSymbol } from "~/qx/ui/icons/symbols";
import type { NavItem } from "~/qx/ui/m3/types";
import PlaceBar from "~/qx/shell/PlaceBar.vue";
import PlaceRail from "~/qx/shell/PlaceRail.vue";
import { nextLandmark, shellCommand, type FrameCall, type FrameText, type Me } from "~/qx/shell/appFrame";
import "~/qx/styles/sheets.css";

const props = withDefaults(
  defineProps<{
    items: readonly NavItem[];
    /** The phone's bar: the rail's destinations without People, reached from the new-chat button instead. */
    barItems: readonly NavItem[];
    text: FrameText;
    listLabel: string;
    detailLabel: string;
    infoLabel?: string;
    /** On one-pane windows, the detail replaces the list. */
    detailOpen: boolean;
    call?: FrameCall | null;
    me?: Me | null;
    tint?: Readonly<Record<string, string>> | null;
    state?: "chat" | "alarm" | "blocked";
    ground?: string;
  }>(),
  { infoLabel: "", call: null, me: null, tint: null, state: "chat", ground: "" }
);
/** `newChat` from Ctrl+N (Add someone); `newChatMenu` from the new-chat button (a sheet of choices); `again`: the open place, tapped. */
const emit = defineEmits<{ newChat: []; newChatMenu: []; newChannel: []; openCall: []; switcher: []; step: [by: 1 | -1]; back: []; me: []; again: [] }>();
const destination = defineModel<string>({ required: true });
const slots = useSlots();
const root = ref<HTMLElement | null>(null);

function landmarks(): HTMLElement[] {
  const found = root.value?.querySelectorAll<HTMLElement>("nav, [data-landmark]") ?? [];
  return [...found].filter((el) => el.getClientRects().length > 0);
}

function focusLandmark(by: 1 | -1): void {
  const marks = landmarks();
  const active = document.activeElement;
  const target = nextLandmark(marks, marks.find((el) => active instanceof Node && el.contains(active)) ?? null, by);
  if (!target) return;
  // A navigation landmark takes the focus on its current destination.
  const into = target.tagName === "NAV" ? (target.querySelector<HTMLElement>("[aria-current=page]") ?? target.querySelector<HTMLElement>("button")) : target;
  into?.focus();
}

function onKeydown(event: KeyboardEvent): void {
  if (event.defaultPrevented) return;
  // Dialogs, sheets and menus keep their own keys.
  if (event.target instanceof Element && event.target.closest("[aria-modal], [role=dialog], [role=alertdialog], [role=menu], dialog")) return;
  const command = shellCommand(event);
  if (!command) return;
  if (command.kind === "back") {
    if (props.detailOpen) emit("back");
    else return;
  } else if (command.kind === "landmark") focusLandmark(command.by);
  else if (command.kind === "settings") destination.value = "settings";
  else if (command.kind === "step") emit("step", command.by);
  else if (command.kind === "newChat") emit("newChat");
  else emit("switcher");
  event.preventDefault();
}

onMounted(() => window.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div ref="root" :class="['app-frame', { 'is-detail': props.detailOpen, 'has-info': !!slots.info, 'is-pile': props.ground }]">
    <button v-if="props.call" type="button" class="app-frame__strip m3-interactive m3-ring" data-call-pill="strip" @click="emit('openCall')">
      <MaterialSymbol class="m3-icon" :icon="callSymbol" />
      <span class="app-frame__strip-name m3-ellipsis">{{ props.call.name }}</span>
      <span class="app-frame__timer">{{ props.call.timer }}</span>
      <span class="m3-visually-hidden">{{ props.call.label }}</span>
    </button>

    <PlaceRail v-model="destination" class="app-frame__rail" :items="props.items" :text="props.text" :me="props.me" :call="props.call" @new-chat="emit('newChatMenu')" @me="emit('me')" @open-call="emit('openCall')" @again="emit('again')" />

    <section class="app-frame__list" :aria-label="props.listLabel" tabindex="-1" data-landmark>
      <slot name="list" />
      <button v-if="destination === 'chats' && !props.ground" type="button" class="app-frame__new m3-interactive m3-ring motion-state motion-press" :aria-label="props.text.newChat" aria-haspopup="menu" @click="emit('newChatMenu')">
        <span class="m3-state motion-state" aria-hidden="true"></span>
        <MaterialSymbol class="m3-icon" :icon="writeNew" />
      </button>
      <Fab v-else-if="destination === 'channels'" class="app-frame__fab-channels" :icon="add" :label="props.text.newChannel" extended data-channel-new @click="emit('newChannel')" />
    </section>

    <main class="app-frame__detail motion-state" :aria-label="props.detailLabel" tabindex="-1" data-landmark :data-sheet="props.tint ? props.state : undefined" :style="props.tint ?? undefined">
      <div class="app-frame__page"><slot name="detail" /></div>
    </main>

    <aside v-if="slots.info" class="app-frame__info" :aria-label="props.infoLabel" tabindex="-1" data-landmark>
      <slot name="info" />
    </aside>

    <PlaceBar v-model="destination" class="app-frame__bar" :items="props.barItems" :label="props.text.nav" :ground="props.ground" @again="emit('again')" />
  </div>
</template>

<style>
@layer components {
  .app-frame {
    position: relative;
    display: grid;
    grid-template: "strip" auto "pane" minmax(0, 1fr) "bar" auto / minmax(0, 1fr);
    flex: 1 1 auto;
    min-block-size: 0;
    background-color: var(--c-surface);
    color: var(--c-on-surface);
    font-family: var(--font);
  }

  .app-frame__list,
  .app-frame__detail,
  .app-frame__info {
    display: flex;
    flex-direction: column;
    grid-area: pane;
    min-inline-size: 0;
    min-block-size: 0;
    outline: none;
  }

  .app-frame__list {
    position: relative;
  }

  .app-frame.is-detail .app-frame__list,
  .app-frame:not(.is-detail) .app-frame__detail,
  .app-frame__rail,
  .app-frame__info {
    display: none;
  }

  .app-frame__page,
  .app-frame__info {
    background-color: var(--c-surface);
    color: var(--c-on-surface);
  }

  .app-frame__page {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-block-size: 0;
  }

  /* The page of an open chat has its colour. */
  .app-frame__detail[data-sheet] .app-frame__page {
    background: none;
    color: inherit;
  }

  .app-frame__bar {
    grid-area: bar;
  }

  /* An open chat has the whole phone. */
  .app-frame.is-detail .app-frame__bar {
    display: none;
  }

  .app-frame__new,
  .app-frame__fab-channels {
    position: absolute;
    inset-block-end: var(--s-16);
    inset-inline-end: var(--s-16);
    z-index: 1;
  }

  .app-frame__new {
    display: grid;
    place-items: center;
    inline-size: 60px;
    block-size: 60px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background-color: var(--sheet-ink);
    color: var(--sheet-on-ink);
    --_icon: 26px;
  }

  .app-frame__strip {
    display: flex;
    grid-area: strip;
    align-items: center;
    gap: var(--s-8);
    min-block-size: var(--target-min);
    padding: 0 var(--s-16);
    border: 0;
    background-color: var(--c-success-container);
    color: var(--c-on-success-container);
    font: var(--t-label-large);
    font-weight: var(--t-label-large-weight-emphasized);
    --_icon: var(--choice-icon);
  }

  .app-frame__strip-name {
    flex: 1 1 auto;
    text-align: start;
  }

  .app-frame__timer {
    font-variant-numeric: tabular-nums;
  }

  @media (width >= 600px) {
    .app-frame {
      grid-template: "rail pane" minmax(0, 1fr) / auto minmax(0, 1fr);
      background-color: var(--c-surface-container);
    }

    .app-frame__strip,
    .app-frame__bar,
    .app-frame__new {
      display: none;
    }

    .app-frame__rail {
      display: flex;
      grid-area: rail;
    }

    .app-frame__detail,
    .app-frame__info {
      margin: calc(8 * var(--u)) calc(8 * var(--u)) calc(8 * var(--u)) 0;
      overflow: hidden;
      border-radius: calc(22 * var(--u));
    }
  }

  /* List-detail: both panes side by side. */
  @media (width >= 840px) {
    .app-frame {
      --_list: min(var(--chat-list), 42vw);

      grid-template: "rail list detail" minmax(0, 1fr) / auto var(--_list) minmax(0, 1fr);
    }

    .app-frame__list {
      grid-area: list;
    }

    .app-frame__detail {
      grid-area: detail;
    }

    .app-frame.is-detail .app-frame__list,
    .app-frame:not(.is-detail) .app-frame__detail {
      display: flex;
    }

    .app-frame.is-pile .app-frame__list {
      grid-column: list / detail;
    }

    .app-frame.is-pile .app-frame__detail {
      display: none;
    }
  }

  @media (width >= 1200px) {
    .app-frame.has-info {
      grid-template: "rail list detail info" minmax(0, 1fr) / auto var(--_list) minmax(0, 1fr) var(--chat-info);
    }

    .app-frame__info {
      display: flex;
      grid-area: info;
    }
  }
}
</style>

<script setup lang="ts">
/**
 * One person of the call. Its size comes from the grid only: speaking
 * changes the ring and the corner shape, never the box, so tiles never jump.
 * Video when there is a stream, else the avatar.
 */
import { ref, watch, watchEffect } from "vue";
import IconButton from "~/qx/ui/m3/IconButton.vue";
import { aspectRatio, fullscreen as fullscreenIcon, fullscreenExit, pictureInPictureAlt, zoomIn as zoomInIcon, zoomOut as zoomOutIcon } from "~/qx/ui/icons/symbols";
import { useScreenView } from "~/qx/features/calls/useScreenView";
import { useI18n } from "~/qx/composables/useI18n";
import Avatar from "~/qx/ui/Avatar.vue";
import MaterialSymbol from "~/qx/ui/icons/MaterialSymbol.vue";
import { micOff, networkCheck, verifiedUser, warning } from "~/qx/ui/icons/symbols";
import { toneOf } from "~/qx/features/calls/tone";
import type { CallPerson } from "~/qx/features/calls/types";

const props = withDefaults(defineProps<{ person: CallPerson; self?: boolean; mirror?: boolean; small?: boolean }>(), { self: false, mirror: false, small: false });
const { t } = useI18n();
const video = ref<HTMLVideoElement | null>(null);
const tile = ref<HTMLElement | null>(null);
const shown = useScreenView(tile, video, props.person.screenView);
watchEffect(() => {
  if (video.value && video.value.srcObject !== props.person.stream) video.value.srcObject = props.person.stream;
});
/** The colour behind a picture; "" with video, initials, or until it is read. */
const tone = ref("");
watch(
  () => (props.person.stream ? "" : (props.person.face?.src ?? "")),
  async (src, _before, onCleanup) => {
    let stale = false;
    onCleanup(() => (stale = true));
    tone.value = "";
    const read = await toneOf(src);
    if (!stale) tone.value = read;
  },
  { immediate: true },
);
</script>

<template>
  <div ref="tile" :class="['call-tile', 'motion-state', { 'is-speaking': person.speaking, 'is-toned': tone }]" :style="tone ? { backgroundColor: tone } : undefined" :data-call-tile="person.id" :data-call-screen-tile="person.screen && person.stream ? '' : undefined">
    <div v-if="person.stream" class="call-tile__viewport">
      <video ref="video" :class="['call-tile__media', { 'is-mirror': mirror, 'is-screen': person.screen, 'is-fill': shown.fill.value, 'is-zoomed': shown.view.zoom > 1 }]" :style="person.screen ? shown.style.value : undefined" @wheel="person.screen && shown.onWheel($event)" @pointerdown="person.screen && shown.onPointerDown($event)" @pointermove="person.screen && shown.onPointerMove($event)" @pointerup="person.screen && shown.onPointerEnd($event)" @pointercancel="person.screen && shown.onPointerEnd($event)" autoplay playsinline :muted="self" :aria-label="self ? t('call.localVideo') : t('call.remoteVideo', { name: person.name })" :data-call-remote-video="self || person.screen ? undefined : ''" :data-call-screen="person.screen ? '' : undefined" />
    </div>
    <div v-else class="call-tile__face">
      <Avatar class="call-tile__avatar" :name="person.face?.name || person.name" :src="person.face?.src ?? ''" :accent="person.accent" :size="small ? 'md' : 'xl'" />
    </div>
    <div v-if="person.screen && person.stream" class="call-tile__tools" role="toolbar" :aria-label="t('call.screen.view.tools')">
      <IconButton :icon="aspectRatio" :label="t(shown.fill.value ? 'call.screen.view.fill' : 'call.screen.view.fit')" variant="tonal" size="s" toggle :selected="shown.fill.value" data-screen-fit @click="shown.toggleFit" />
      <IconButton :icon="zoomOutIcon" :label="t('call.screen.view.zoomOut')" variant="tonal" size="s" :disabled="shown.view.zoom <= 1" data-screen-zoom-out @click="shown.zoomOut" />
      <button v-if="shown.view.zoom > 1" type="button" class="call-tile__zoom m3-interactive m3-ring" :aria-label="`${t('call.screen.view.reset')} ${Math.round(shown.view.zoom * 100)}%`" data-screen-zoom-reset @click="shown.reset"><span class="m3-state" aria-hidden="true"></span>{{ Math.round(shown.view.zoom * 100) }}%</button>
      <IconButton :icon="zoomInIcon" :label="t('call.screen.view.zoomIn')" variant="tonal" size="s" :disabled="shown.view.zoom >= 4" data-screen-zoom-in @click="shown.zoomIn" />
      <IconButton :icon="shown.fullscreen.value ? fullscreenExit : fullscreenIcon" :label="t(shown.fullscreen.value ? 'call.screen.view.exitFullscreen' : 'call.screen.view.fullscreen')" variant="tonal" size="s" data-screen-fullscreen @click="shown.toggleFullscreen" />
      <IconButton v-if="shown.popOutSupported" :icon="pictureInPictureAlt" :label="t(shown.popped.value ? 'call.screen.view.popIn' : 'call.screen.view.popOut')" variant="tonal" size="s" data-screen-popout @click="shown.popOut" />
    </div>
    <div v-if="person.poor || person.muted" class="call-tile__top">
      <span v-if="person.poor" class="call-tile__flag is-warn"><MaterialSymbol class="m3-icon" :icon="networkCheck" /><span class="m3-ellipsis">{{ t("call.slow") }}</span></span>
      <span class="call-tile__marks">
        <MaterialSymbol v-if="person.muted" class="m3-icon call-tile__muted" :icon="micOff" :label="t('call.peer.muted', { name: person.name })" />
      </span>
    </div>
    <span class="call-tile__name">
      <span class="m3-ellipsis">{{ person.name }}</span>
      <MaterialSymbol v-if="person.trust === 'verified'" class="m3-icon" :icon="verifiedUser" filled :label="t('call.verified')" />
      <MaterialSymbol v-else-if="person.trust === 'changed'" class="m3-icon call-tile__changed" :icon="warning" :label="t('call.keyChanged')" />
    </span>
  </div>
</template>

<style>
@layer components {
  .call-tile {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr) auto;
    place-items: center;
    min-inline-size: 0;
    min-block-size: 0;
    overflow: hidden;
    container-type: size;
    border-radius: var(--r-large);
    outline: var(--s-4) solid transparent;
    outline-offset: calc(-1 * var(--s-4));
    background-color: var(--c-surface-container-high);
    color: var(--c-on-surface);
  }

  .call-tile.is-speaking {
    border-radius: var(--r-extra-large);
    outline-color: var(--c-primary);
  }

  /* On a picture's colour the ring keeps its contrast against a band of surface inside it. */
  .call-tile.is-toned.is-speaking {
    box-shadow: inset 0 0 0 var(--s-8) var(--c-surface);
  }

  .call-tile__viewport {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }

  .call-tile__media {
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
  }

  /* The whole tile (an absolute child of a grid is placed against its area), so a mark never moves it. */
  .call-tile__face {
    position: absolute;
    inset: 0;
    grid-area: 1 / 1 / -1 / -1;
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
    min-block-size: 0;
    container-type: size;
  }

  .call-tile .call-tile__avatar {
    /* In the middle, with a label's row left free above and below. */
    --_size: min(var(--avatar-size-xl), 100cqb - 2 * (var(--t-label-large-line-height) + var(--s-24)), 84cqw);
    --_type: calc(var(--_size) * 0.375);
  }

  /* A shared screen is shown whole: its edges may hold what matters. */
  .call-tile__media.is-screen {
    object-fit: contain;
    touch-action: none;
  }

  .call-tile__media.is-screen.is-fill {
    object-fit: cover;
  }

  .call-tile__media.is-zoomed {
    cursor: grab;
  }

  /* The viewer's tools sit in a pill at the top end; a shared screen has no mute mark there. */
  .call-tile__tools {
    position: absolute;
    inset-block-start: var(--s-12);
    inset-inline-end: var(--s-12);
    display: flex;
    align-items: center;
    gap: var(--s-4);
    padding: var(--s-4);
    border-radius: var(--r-full);
    background-color: var(--c-surface-container-highest);
    box-shadow: var(--e-2);
  }

  .call-tile__zoom {
    position: relative;
    min-block-size: var(--target-min);
    padding-inline: var(--s-8);
    border: 0;
    border-radius: var(--r-full);
    background: none;
    color: var(--c-on-surface);
    font: var(--t-label-large);
    font-variant-numeric: tabular-nums;
  }

  .call-tile__media.is-mirror {
    scale: -1 1;
  }

  .call-tile__name,
  .call-tile__flag,
  .call-tile__marks > * {
    display: inline-flex;
    align-items: center;
    gap: var(--s-4);
    padding: var(--s-4) var(--s-12);
    border-radius: var(--r-full);
    background-color: var(--c-surface-container-highest);
    color: var(--c-on-surface);
    font: var(--t-label-large);
  }

  /* Painted over the face. */
  .call-tile__name,
  .call-tile__top {
    position: relative;
  }

  .call-tile__name {
    grid-row: 3;
    justify-self: start;
    min-inline-size: 0;
    max-inline-size: calc(100% - var(--s-24));
    margin: 0 var(--s-12) var(--s-12);
  }

  .call-tile__flag {
    min-inline-size: 0;
    max-inline-size: 100%;
  }

  .call-tile__top {
    display: flex;
    grid-row: 1;
    align-items: center;
    justify-content: space-between;
    justify-self: stretch;
    gap: var(--s-4);
    margin: var(--s-12) var(--s-12) 0;
  }

  .call-tile__marks {
    display: flex;
    gap: var(--s-4);
    margin-inline-start: auto;
  }

  .call-tile__marks > * {
    position: static;
    padding: var(--s-4);
  }

  /* In a short tile (the speaker strip) the slow-connection flag keeps only its
     icon, read aloud but not shown, so it never covers the face. */
  @container (block-size < 10rem) {
    .call-tile__top {
      margin: var(--s-4) var(--s-4) 0;
    }

    .call-tile__name {
      max-inline-size: calc(100% - var(--s-8));
      margin: 0 var(--s-4) var(--s-4);
    }

    .call-tile__flag {
      padding: var(--s-4);
    }

    .call-tile__flag > .m3-ellipsis {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }

  /* Short and narrow: the picture above, the name below, the mark in the corner. */
  @container (block-size < 10rem) {
    .call-tile__face {
      position: static;
      grid-area: 1 / 1 / 3 / -1;
    }

    .call-tile .call-tile__avatar {
      --_size: min(var(--avatar-size-xl), 100cqb - var(--s-8), 100cqw - 2 * (var(--s-32) + var(--s-4)));
    }

    .call-tile__top {
      position: absolute;
      inset: 0 0 auto;
    }
  }

  /* Short and wide: one row, picture, name, mark. */
  @container (block-size < 8rem) and (inline-size > 9.5rem) {
    .call-tile__face {
      position: absolute;
      inset-block: 0;
      inset-inline: var(--s-8) auto;
      grid-area: 1 / 1 / -1 / -1;
      inline-size: 64cqb;
    }

    .call-tile .call-tile__avatar {
      --_size: min(var(--avatar-size-xl), 100cqw);
    }

    .call-tile__name,
    .call-tile__top {
      position: absolute;
      inset-block: 0;
      grid-area: 1 / 1 / -1 / -1;
      block-size: fit-content;
      margin: auto 0;
    }

    .call-tile__name {
      inset-inline: calc(64cqb + var(--s-16)) auto;
      max-inline-size: calc(100% - 64cqb - var(--s-16) - var(--s-64) - var(--s-8));
    }

    .call-tile__top {
      inset-inline: auto var(--s-4);
      gap: var(--s-4);
    }
  }

  .call-tile__muted,
  .call-tile__flag.is-warn {
    background-color: var(--c-error-container);
    color: var(--c-on-error-container);
  }

  .call-tile__changed {
    color: var(--c-error);
  }
}
</style>

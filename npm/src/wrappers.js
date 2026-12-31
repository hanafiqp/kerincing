// A small component per framework, copied next to the icons. Each one only mounts and cleans up;
// drawing, motion and sound stay in mount.js.
export const WRAPPERS = {
  react: { file: "Kerincing.jsx", source: `"use client";
import { useEffect, useRef } from "react";
import { mount } from "./mount.js";

// <Kerincing icon={bell} look="fun" size={48} color="#e5484d" sound={false} motion={false} onClick={...} />
export function Kerincing({ icon, look = "fun", size = 48, color, bold = false, sound = true, motion = true, ...rest }) {
  const ref = useRef(null);
  useEffect(() => mount(ref.current, icon, { style: look, size, color, bold, sound, motion }).destroy, [icon, look, size, color, bold, sound, motion]);
  return <button type="button" ref={ref} {...rest} />;
}
` },
  vue: { file: "Kerincing.vue", source: `<script setup>
import { onBeforeUnmount, ref, watchPostEffect } from "vue";
import { mount } from "./mount.js";

// <Kerincing :icon="bell" look="fun" :size="48" color="#e5484d" :sound="false" :motion="false" @click="..." />
const props = defineProps({
  icon: { type: Object, required: true },
  look: { type: String, default: "fun" },
  size: { type: Number, default: 48 },
  color: String,
  bold: Boolean,
  sound: { type: Boolean, default: true },
  motion: { type: Boolean, default: true },
});
const el = ref(null);
let mounted;
watchPostEffect(() => {
  mounted?.destroy();
  mounted = el.value && mount(el.value, props.icon, { style: props.look, size: props.size, color: props.color, bold: props.bold, sound: props.sound, motion: props.motion });
});
onBeforeUnmount(() => mounted?.destroy());
</script>

<template><button ref="el" type="button" /></template>
` },
  svelte: { file: "Kerincing.svelte", source: `<script>
  import { mount } from "./mount.js";

  // <Kerincing icon={bell} look="fun" size={48} color="#e5484d" sound={false} motion={false} onclick={...} />
  let { icon, look = "fun", size = 48, color = undefined, bold = false, sound = true, motion = true, ...rest } = $props();
  let el;
  $effect(() => mount(el, icon, { style: look, size, color, bold, sound, motion }).destroy);
</script>

<button bind:this={el} type="button" {...rest}></button>
` },
};

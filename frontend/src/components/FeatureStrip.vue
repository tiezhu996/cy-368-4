<script setup lang="ts">
import type { FeatureItem } from "../types";

const props = defineProps<{
  items: FeatureItem[];
  activeTitle: string | null;
}>();

const emit = defineEmits<{
  (e: "select", title: string | null): void;
}>();

function handleClick(title: string) {
  if (props.activeTitle === title) {
    emit("select", null);
  } else {
    emit("select", title);
  }
}
</script>

<template>
  <section class="feature-strip" aria-label="核心功能">
    <article
      v-for="item in items"
      :key="item.title"
      class="feature-panel"
      :class="{ 'is-active': activeTitle === item.title }"
      tabindex="0"
      role="button"
      @click="handleClick(item.title)"
      @keydown.enter="handleClick(item.title)"
      @keydown.space.prevent="handleClick(item.title)"
    >
      <span class="pill">{{ item.metric }}</span>
      <strong>{{ item.title }}</strong>
      <p>{{ item.description }}</p>
    </article>
  </section>
</template>

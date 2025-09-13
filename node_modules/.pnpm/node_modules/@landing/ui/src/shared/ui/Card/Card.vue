<script setup lang="ts">
defineProps({
  title: String,
  imageUrl: String,
});
</script>

<template>
  <div
    class="rounded-lg border bg-card text-card-foreground shadow-sm max-w-[350px]"
  >
    <img
      v-if="imageUrl"
      :src="imageUrl"
      alt="Card Image"
      class="rounded-t-lg"
    />
    <div class="p-6">
      <h3
        v-if="title"
        class="text-2xl font-semibold leading-none tracking-tight mb-2"
      >
        {{ title }}
      </h3>
      <div class="text-sm text-muted-foreground">
        <slot />
      </div>
    </div>
  </div>
</template>

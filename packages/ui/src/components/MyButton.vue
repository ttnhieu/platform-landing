<template>
  <button :class="classes" @click="onClick">
    {{ label }}
  </button>
</template>

<script lang="ts" setup>
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    label: string;
    primary?: boolean;
    size?: "small" | "medium" | "large";
  }>(),
  { primary: false, size: "medium" }
);

const emit = defineEmits<{
  (e: "click"): void;
}>();

const classes = computed(() => [
  "font-bold",
  "py-2",
  "px-4",
  "rounded",
  {
    "bg-blue-500 hover:bg-blue-700 text-white": props.primary,
    "bg-gray-200 hover:bg-gray-300 text-black": !props.primary,
    "text-sm": props.size === "small",
    "text-base": props.size === "medium",
    "text-lg": props.size === "large",
  },
]);

const onClick = () => {
  emit("click");
};
</script>

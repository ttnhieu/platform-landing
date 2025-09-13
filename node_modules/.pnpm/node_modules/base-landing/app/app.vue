<template>
  <div class="p-10">
    <h1 class="text-3xl font-bold mb-4">Chào mừng đến với Landing Page A!</h1>
    <Button label="Nút chính" :primary="true" @click="handleClick" />
    <Button label="Nút phụ" class="ml-2" />
    <Card
      title="Product Title"
      image-url="https://primefaces.org/cdn/primevue/images/galleria/galleria10.jpg"
    >
      <p>{{ description }}</p>
    </Card>
    <Tag value="New"></Tag>
  </div>
</template>
<script setup lang="ts">
import { Button, Card } from "@landing/ui";
const description = "Nội dung chính bên trong thẻ (qua slot)";

const handleClick = () => {
  alert("Button clicked!");
};
</script>

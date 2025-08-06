<template>
  <div>
    <div>Render this</div>
    <div>{{ data }}</div>
  </div>
</template>

<script setup lang="ts">
const data = ref<object>({ default: 'default' });

onMounted(async () => {
  const _data = await $fetch('/__mocks__/info');
  data.value = _data;
});
</script>

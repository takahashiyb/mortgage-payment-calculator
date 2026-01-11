<script setup>
import { reactive } from 'vue'

import DesignContainer from '@/design-system/DesignContainer.vue'
// import ColorCard from "@/design-system/ColorCard.vue";

import data from '@/design-system/data/data.json'

const json = reactive(data)
</script>

<template>
  <div>
    <DesignContainer v-for="category in json" :key="category.category" :object="category">
    </DesignContainer>
  </div>
</template>

<style scoped>
div {
  display: grid;
  align-items: start;
  padding-bottom: 50px;
}
</style>

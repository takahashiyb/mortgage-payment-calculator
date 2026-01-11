<script setup>
import { useFormStore } from '@/stores/counter.js'

const store = useFormStore()
</script>

<template>
  <button type="submit" @click="store.updateErrorStates">
    <img src="/public/assets/images/icon-calculator.svg" alt="icon calculator" />
    <p>Calculate Repayments</p>
  </button>
</template>

<style scoped>
button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-150);

  background-color: hsl(var(--lime-color));
  color: var(--slate-900-color);
  font: var(--font-preset-3);
  cursor: pointer;

  padding: var(--spacing-200);

  border: none;
  border-radius: 9em;
}

button:hover,
button:focus-visible {
  background-color: hsl(var(--lime-color), 0.4);

  outline: none;
}

@media (min-width: 43.75rem) {
  button {
    justify-self: start;
    padding-inline: var(--spacing-500);
  }
}
</style>

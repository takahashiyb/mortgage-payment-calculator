<script setup>
import { computed } from 'vue'
import { useFormStore } from '@/stores/counter'

const store = useFormStore()

const input = computed({
  get: () => store.mortgageType.value,
  set: (val) => (store.mortgageType.value = val),
})

const isError = computed({
  get: () => store.mortgageType.error,
  set: (val) => (store.mortgageType.error = val),
})
</script>
<template>
  <div role="formgroup">
    <fieldset>
      <legend>Mortgage Type</legend>
      <label>
        <input
          v-model="input"
          type="radio"
          name="mortgage-type"
          value="repayment"
          @click="isError = false"
          required
        />Repayment</label
      >
      <label>
        <input
          v-model="input"
          type="radio"
          name="mortgage-type"
          value="interest"
          @click="isError = false"
        />Interest Only</label
      >
    </fieldset>
    <p class="errorMessage" v-if="isError">This field is required</p>
  </div>
</template>
<style scoped>
fieldset {
  display: grid;
  gap: var(--spacing-150);

  border: none;
}

legend {
  color: hsl(var(--slate-700-color));
  font: var(--font-preset-4);

  padding-bottom: var(--spacing-150);
}

label {
  display: grid;
  grid-template-columns: min-content 1fr;
  gap: var(--spacing-200);

  color: hsl(var(--slate-900-color));
  font: var(--font-preset-3);
  cursor: pointer;

  padding: var(--spacing-150) var(--spacing-200);

  border: 1.2px hsl(var(--slate-500-color)) solid;
  border-radius: 4px;
}

label:has(input[type='radio']:checked) {
  background-color: hsl(var(--lime-color), 0.1);

  border: 1.2px hsl(var(--lime-color)) solid;
}

input[type='radio'] {
  height: 24px;
  aspect-ratio: 1;
  accent-color: hsl(var(--lime-color));
  outline: none;
}

label:has(input[type='radio']:hover) {
  border-color: hsl(var(--lime-color));
}

.errorMessage {
  color: hsl(var(--red-color));
  font: var(--font-preset-5);

  padding-top: var(--spacing-200);
}
</style>

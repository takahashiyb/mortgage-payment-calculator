<script setup>
import { useFormStore } from '@/stores/counter'
import { defineProps, computed } from 'vue'

const store = useFormStore()

const props = defineProps({
  id: String,
  extension: String,
})

const nameCamel = toCamel(props.id)

const input = computed({
  get: () => store[nameCamel].value,
  set: (val) => (store[nameCamel].value = val),
})

const isError = computed({
  get: () => store[nameCamel].error,
  set: (val) => (store[nameCamel].error = val),
})

const isTouched = computed({
  get: () => store[nameCamel].touched,
  set: (val) => (store[nameCamel].touched = val),
})

function toCamel(str) {
  return str
    .split('-')
    .map((part, index) => (index === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1)))
    .join('')
}

function textLabel(str) {
  return str
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
    .trim()
}

function checkError(val) {
  if (val === '' && isTouched) {
    isError.value = true
  } else {
    isError.value = false
  }
}

function changeTouch() {
  isTouched.value = true
  checkError(input.value)
}
</script>

<template>
  <div role="formgroup">
    <label :for="props.id"> {{ textLabel(props.id) }} </label>
    <div class="input-box" :class="{ error: isError }">
      <div class="extensions" :class="{ error: isError }" v-if="props.extension === 'prefix'">
        <slot></slot>
      </div>
      <input
        :id="props.id"
        type="number"
        @keydown="['-', 'e', 'E'].includes($event.key) && $event.preventDefault()"
        v-model="input"
        @blur="changeTouch()"
        step="0.01"
        required
      />
      <div class="extensions" :class="{ error: isError }" v-if="props.extension === 'suffix'">
        <slot></slot>
      </div>
    </div>
    <p class="errorMessage" v-if="isError">This field is required</p>
  </div>
</template>
<style scoped>
.input-box {
  display: flex;

  font: var(--font-preset-3);

  border: 1.3px hsl(var(--slate-500-color)) solid;
  border-radius: 4px;

  overflow: hidden;
}

.input-box.error {
  border-color: hsl(var(--red-color));
}

div [role='formgroup'] {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-150);
}

label {
  color: hsl(var(--slate-700-color));
  font: var(--font-preset-4);
}

.input-box:has(input[type='number']:hover) {
  border-color: hsl(var(--slate-900-color));
}

.input-box:has(input[type='number']:focus-visible) {
  border-color: hsl(var(--lime-color));
}

.input-box:has(input[type='number']:focus-visible) .extensions {
  background-color: hsl(var(--lime-color));
  border-color: hsl(var(--lime-color));
}

input {
  flex: 1;

  color: hsl(var(--slate-900-color));
  padding: var(--spacing-150) var(--spacing-200);

  border: none;
  outline: none;
}

/* Chrome, Safari, Edge, Opera */
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Firefox */
input[type='number'] {
  -moz-appearance: textfield;
}

.extensions {
  background-color: hsl(var(--slate-100-color));
  color: hsl(var(--slate-700-color));

  padding: 12px var(--spacing-200);
}

.extensions.error {
  background-color: hsl(var(--red-color));
  color: hsl(var(--white-color));
}

.errorMessage {
  color: hsl(var(--red-color));
  font: var(--font-preset-5);
}
</style>

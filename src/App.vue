<script setup>
import { computed } from 'vue'
import { useFormStore } from './stores/counter.js'

import InputNumber from './components/InputNumber.vue'
import InputRadio from './components/InputRadio.vue'
import SubmitButton from './components/SubmitButton.vue'

const store = useFormStore()

store.initWatchers()

const form = computed({
  get: () => store.formCompletion.complete,
  set: (val) => (store.formCompletion.complete = val),
})
</script>

<template>
  <main>
    <form class="section section__form" @submit.prevent="form = true">
      <div>
        <h1>Mortgage Calculator</h1>
        <p class="clear-all" @click="store.$reset()" tabindex="0">Clear All</p>
      </div>
      <div class="container__inputs">
        <InputNumber :id="'mortgage-amount'" :extension="'prefix'">£</InputNumber>
        <InputNumber :id="'mortgage-terms'" :extension="'suffix'" class="col-1">years</InputNumber>
        <InputNumber :id="'interest-rate'" :extension="'suffix'" class="col-2">%</InputNumber>
        <InputRadio></InputRadio>
      </div>
      <SubmitButton></SubmitButton>
    </form>
    <section class="section__result">
      <div class="section container__result" v-if="form">
        <h2 style="padding-bottom: var(--spacing-200)">Your results</h2>
        <p class="result-description" style="padding-bottom: var(--spacing-500)">
          Your results are shown below based on the information you provided. To adjust the results,
          edit the form and click “calculate repayments” again.
        </p>
        <div class="container__stats">
          <div class="container__amounts">
            <p class="result-description">Your monthly {{ store.mortgageType.value }}</p>
            <p class="monthly-amount"><span>£</span>{{ store.getMonthlyPayments }}</p>
          </div>
          <hr />
          <div class="container__amounts">
            <p class="result-description">Total you'll repay over the term</p>
            <p class="total-amount"><span>£</span>{{ store.getTotalPayments }}</p>
          </div>
        </div>
      </div>
      <div class="section container__result empty" v-else>
        <img
          src="/assets/images/illustration-empty.svg"
          alt="illustration representing an empty form"
        />
        <h2>Results shown here</h2>
        <p class="result-description">
          Complete the form and click “calculate repayments” to see what your monthly repayments
          would be.
        </p>
      </div>
    </section>
  </main>
</template>

<style scoped>
main {
  max-width: 1600px;
  background-color: hsl(var(--white-color));

  overflow: hidden;
}

.section {
  padding: var(--spacing-400) var(--spacing-300);
}

.clear-all {
  display: inline-block;

  color: hsl(var(--slate-700-color));
  font: var(--font-preset-4);
  text-decoration: underline;
  cursor: pointer;

  outline: none;
}

.clear-all:hover,
.clear-all:focus {
  color: hsl(var(--slate-900-color));
}

.section__form,
.container__inputs {
  display: grid;
  gap: var(--spacing-300);
}

.container__result {
  display: inline-flex;
  flex-direction: column;
  gap: var(--spacing-200);

  height: 100%;
  width: 100%;
  background-color: hsl(var(--slate-900-color));

  padding: var(--spacing-400) var(--spacing-300);
}

.container__result.empty {
  text-align: center;
}

.container__result img {
  height: 192px;
  aspect-ratio: 1;
}

.container__stats {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-400);

  background-color: hsl(0deg, 0%, 0%, 25%);

  padding: var(--spacing-400);

  border-radius: 8px;
  border-top: 4px hsl(var(--lime-color)) solid;
}

.container__result h2,
.total-amount {
  font: var(--font-preset-2);
  color: hsl(var(--white-color));
}

.container__amounts {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-100);
}

.result-description {
  font: var(--font-preset-4);
  color: hsl(var(--slate-300-color));
}

.monthly-amount {
  font: var(--font-preset-1);
  color: hsl(var(--lime-color));
}

@media (min-width: 43.75rem) {
  main {
    border-radius: 16px;
  }

  .section__form,
  .container__result {
    padding: var(--spacing-500);
  }

  .container__inputs {
    grid-template-columns: repeat(2, 1fr);
  }

  .container__inputs > * {
    grid-column: 1/-1;
  }

  .col-1 {
    grid-column: 1;
  }
  .col-2 {
    grid-column: 2;
  }
}

@media (min-width: 64rem) {
  main {
    display: grid;
    grid-template-columns: 1fr 1fr;

    border-radius: 24px;
  }

  .container__result {
    justify-content: center;

    border-bottom-left-radius: 48px;
  }
}
</style>

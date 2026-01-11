import { watch } from 'vue'
import { defineStore } from 'pinia'
import Decimal from 'decimal.js'

export const useFormStore = defineStore('form', {
  state: () => ({
    mortgageAmount: { value: '', error: false, touched: false },
    mortgageTerms: { value: '', error: false, touched: false },
    interestRate: { value: '', error: false, touched: false },
    mortgageType: { value: '', error: false },
    formCompletion: { complete: false },
  }),

  getters: {
    getMonthlyPayments(state) {
      if (this.mortgageType.value === 'repayment') {
        return this.formatWithCommas(this.calculateMonthlyRepayment().toFixed(2))
      }
      if (this.mortgageType.value === 'interest') {
        return this.formatWithCommas(this.calculateMonthlyInterest().toFixed(2))
      }
    },
    getTotalPayments(state) {
      if (this.mortgageType.value === 'repayment') {
        return this.formatWithCommas(this.calculateTotalRepayment().toFixed(2))
      }
      if (this.mortgageType.value === 'interest') {
        return this.formatWithCommas(this.calculateTotalInterest().toFixed(2))
      }
    },
  },

  actions: {
    updateErrorStates() {
      if (!this.mortgageAmount.value) {
        this.mortgageAmount.error = true
      }
      if (!this.mortgageTerms.value) {
        this.mortgageTerms.error = true
      }
      if (!this.interestRate.value) {
        this.interestRate.error = true
      }
      if (!this.mortgageType.value) {
        this.mortgageType.error = true
      }
      return
    },
    initWatchers() {
      watch(
        () => [
          this.mortgageAmount.value,
          this.mortgageTerms.value,
          this.interestRate.value,
          this.mortgageType.value,
        ],
        () => {
          if (this.formCompletion.complete === true) {
            this.formCompletion.complete = false
          }
        },
      )
    },
    convertRateToMonthly() {
      const percent = new Decimal(this.interestRate.value)
      const convert = new Decimal(0.01)
      const annual = percent.mul(convert)
      return annual.div(12)
    },
    convertYearsToMonths() {
      const years = new Decimal(this.mortgageTerms.value)
      return years.mul(12)
    },
    calculateMonthlyRepayment() {
      const amount = new Decimal(this.mortgageAmount.value)
      const terms = this.convertYearsToMonths()
      const interest = this.convertRateToMonthly()

      const onePlusRToPow = interest.plus(1).pow(terms)
      const dividend = interest.mul(onePlusRToPow)
      const divisor = onePlusRToPow.minus(1)

      return dividend.div(divisor).mul(amount)
    },
    calculateTotalRepayment() {
      const monthly = this.calculateMonthlyRepayment()
      const terms = this.convertYearsToMonths()

      return monthly.mul(terms)
    },
    calculateMonthlyInterest() {
      const amount = new Decimal(this.mortgageAmount.value)
      const interest = this.convertRateToMonthly()

      return amount.mul(interest)
    },
    calculateTotalInterest() {
      const monthlyPayment = this.calculateMonthlyInterest()
      const years = new Decimal(this.mortgageTerms.value)

      return monthlyPayment.mul(years)
    },
    formatWithCommas(value) {
      if (value === null || value === undefined || value === '') return ''
      const [int, dec] = String(value).split('.')
      const formattedInt = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
      return dec ? `${formattedInt}.${dec}` : formattedInt
    },
  },
})

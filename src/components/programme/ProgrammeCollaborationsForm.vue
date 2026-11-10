<script setup lang="ts">
import { useProgrammeCollaborationsStore } from '@/stores/programmeCollaborations'

const store = useProgrammeCollaborationsStore()
</script>

<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
    <div class="p-6">
      <div class="mb-6">
        <h2 class="text-base font-semibold text-gray-900 mb-1">Current collaborations</h2>
        <p class="text-sm text-gray-500">
          Enter up to 5 organisations with whom you collaborate on this project. These should be private organisations or NGOs, not public institutions.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
        <div v-for="(_, index) in store.organisations" :key="index">
          <label :for="`collaboration${index + 1}`" class="block text-sm font-medium text-gray-700 mb-1.5">
            Organisation {{ index + 1 }} <span class="text-gray-400 text-xs font-normal">(optional)</span>
          </label>
          <input
            :id="`collaboration${index + 1}`"
            v-model="store.organisations[index]"
            type="text"
            maxlength="255"
            class="block w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors sm:text-sm"
          />
        </div>
      </div>
    </div>
  </div>
</template>

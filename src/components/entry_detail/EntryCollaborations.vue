<script setup lang="ts">
import BaseCard from '@/components/common/BaseCard.vue'

defineProps<{
  collaborations: string[]
}>()
</script>

<template>
  <BaseCard class="mt-6 bg-white border-slate-100 shadow-sm relative overflow-hidden">
    <div class="section-title mt-0">
      <h3 class="text-slate-800 font-bold text-base">Current collaborations</h3>
    </div>
    <ul v-if="collaborations.length" class="space-y-2">
      <li
        v-for="(organisation, index) in collaborations"
        :key="index"
        class="px-3 py-2 rounded-lg text-sm text-slate-700 bg-slate-50 border border-slate-100 break-words"
      >
        {{ organisation }}
      </li>
    </ul>
    <div v-else class="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
      <p class="text-sm text-slate-500 font-medium">No collaborations recorded.</p>
    </div>
  </BaseCard>
</template>

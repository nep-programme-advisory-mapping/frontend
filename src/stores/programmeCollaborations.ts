import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { MAX_COLLABORATIONS } from '@/constants/programme'

const emptyFields = () => Array.from({ length: MAX_COLLABORATIONS }, () => '')

export const useProgrammeCollaborationsStore = defineStore('programmeCollaborations', () => {
  const organisations = ref<string[]>(emptyFields())

  const collaborationsData = computed(() =>
    organisations.value.map((name) => name.trim()).filter((name) => name !== ''),
  )

  function initCollaborations(list: string[] | null | undefined) {
    const fields = emptyFields()
    ;(list || []).slice(0, MAX_COLLABORATIONS).forEach((name, index) => {
      fields[index] = name
    })
    organisations.value = fields
  }

  function reset() {
    organisations.value = emptyFields()
  }

  return { organisations, collaborationsData, initCollaborations, reset }
})

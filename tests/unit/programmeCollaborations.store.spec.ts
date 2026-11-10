import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useProgrammeCollaborationsStore } from '@/stores/programmeCollaborations'

describe('programmeCollaborations store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('starts with five empty fields and no data', () => {
    const store = useProgrammeCollaborationsStore()
    expect(store.organisations).toEqual(['', '', '', '', ''])
    expect(store.collaborationsData).toEqual([])
  })

  it('trims names and ignores blank fields', () => {
    const store = useProgrammeCollaborationsStore()
    store.organisations[0] = '  Example NGO  '
    store.organisations[2] = '   '
    store.organisations[4] = 'Example Foundation'
    expect(store.collaborationsData).toEqual(['Example NGO', 'Example Foundation'])
  })

  it('loads a saved list into the fields, keeping five fields and at most five names', () => {
    const store = useProgrammeCollaborationsStore()
    store.initCollaborations(['A', 'B'])
    expect(store.organisations).toEqual(['A', 'B', '', '', ''])

    store.initCollaborations(['A', 'B', 'C', 'D', 'E', 'F'])
    expect(store.organisations).toEqual(['A', 'B', 'C', 'D', 'E'])
  })

  it('clears every field on reset', () => {
    const store = useProgrammeCollaborationsStore()
    store.initCollaborations(['A'])
    store.reset()
    expect(store.collaborationsData).toEqual([])
    expect(store.organisations).toHaveLength(5)
  })
})

import { ref, onMounted } from 'vue'
import { defineStore } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { memberApi } from '@/api/member.api'
import { useToast } from '@/utils/toast'
import { isValidWebsite, WEBSITE_ERROR } from '@/utils/website'

export const useOrganisationProfileStore = defineStore('organisationProfile', () => {
  const orgName = ref('')
  const userEmail = ref('')
  const contactName = ref('')
  const website = ref('')
  const websiteError = ref('')
  const shortDescription = ref('')
  const memberSince = ref('')
  const submittedCount = ref(0)
  const saving = ref(false)
  const loading = ref(true)
  const showChangePassword = ref(false)

  const toast = useToast()

  async function loadOrg() {
    loading.value = true
    try {
      const auth = useAuthStore()
      if (!auth.currentUser) {
        await auth.fetchCurrentUser().catch(() => {})
      }
      const [orgRes, entriesRes] = await Promise.all([
        memberApi.getMyOrganisation(),
        memberApi.getSubmittedProgrammeEntries(1).catch(() => ({ data: { total: 0 } })),
      ])
      const org = orgRes.data.data || orgRes.data
      orgName.value = org.name || ''
      userEmail.value = org.email || ''
      contactName.value = org.contact_name || ''
      website.value = org.website || ''
      shortDescription.value = org.short_description || ''
      websiteError.value = ''
      memberSince.value = org.member_since ? String(org.member_since) : ''
      submittedCount.value = entriesRes.data?.total ?? entriesRes.data?.data?.length ?? 0
    } catch (err) {
      console.error('[loadOrg] Failed to load organisation profile:', err)
      toast.error('Failed to load organisation details.')
    } finally {
      loading.value = false
    }
  }

  async function save() {
    websiteError.value = isValidWebsite(website.value) ? '' : WEBSITE_ERROR
    if (websiteError.value) return
    saving.value = true
    try {
      await memberApi.updateMyOrganisation({
        contact_name: contactName.value,
        website: website.value.trim() || null,
        short_description: shortDescription.value.trim() || null,
      })
      toast.success('Contact details updated')
    } catch (err: any) {
      const serverWebsiteError = err?.response?.data?.errors?.website?.[0]
      if (serverWebsiteError) websiteError.value = serverWebsiteError
      toast.error(serverWebsiteError || 'Failed to update contact details.')
    } finally {
      saving.value = false
    }
  }

  return {
    orgName, userEmail, contactName, website, websiteError, shortDescription, memberSince, submittedCount,
    saving, loading, showChangePassword,
    loadOrg, save,
  }
})

import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ProgramListing from '~/components/dashboard/ProgramListing.vue'

describe('ProgramListing', () => {
  it('renders the component', async () => {
    const component = await mountSuspended(ProgramListing)
    expect(component.exists()).toBe(true)
  })

  it('displays the program title', async () => {
    const component = await mountSuspended(ProgramListing)
    expect(component.text()).toContain('Program')
  })
})

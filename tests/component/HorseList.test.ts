import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import HorseList from '~/components/dashboard/HorseList.vue'

describe('HorseList', () => {
  it('renders the component', async () => {
    const component = await mountSuspended(HorseList)
    expect(component.exists()).toBe(true)
  })

  it('displays the horses list title', async () => {
    const component = await mountSuspended(HorseList)
    expect(component.text()).toContain('Horses List')
  })

  it('displays column headers', async () => {
    const component = await mountSuspended(HorseList)
    const text = component.text()
    expect(text).toContain('Name')
    expect(text).toContain('Condition')
    expect(text).toContain('Color')
  })
})

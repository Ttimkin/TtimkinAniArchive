import { reactive } from 'vue'

const state = reactive({ visible: false, message: '' })
let timer = null

export function useToast() {
  function show(message, duration = 2600) {
    state.message = message
    state.visible = true
    clearTimeout(timer)
    timer = setTimeout(() => {
      state.visible = false
    }, duration)
  }
  function hide() {
    state.visible = false
  }
  return { state, show, hide }
}

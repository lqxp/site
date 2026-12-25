import { vSafeHtml } from '~/qx/ui/safeHtml'

// The app's own directive: text it has already made safe.
export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.directive('safe-html', vSafeHtml)
})

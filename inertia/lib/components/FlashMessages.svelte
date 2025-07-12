<script lang="ts">
  import { page } from '@inertiajs/svelte'
  import { toast } from 'svelte-sonner'
  import { onMount } from 'svelte'

  // Access flash messages from shared data
  let flash = $derived($page.props.flash as { success?: string; errors?: any })
  
  // Keep track of shown messages to prevent duplicates
  let shownMessages = new Set<string>()
  let isComponentMounted = false

  onMount(() => {
    isComponentMounted = true
  })

  // Watch for flash messages and show toasts
  $effect(() => {
    if (!isComponentMounted) return
    
    // Small delay to ensure DOM is ready
    setTimeout(() => {
      // Show success toast if message is new
      if (flash?.success) {
        const messageKey = `success:${flash.success}`
        if (!shownMessages.has(messageKey)) {
          shownMessages.add(messageKey)
          toast.success(flash.success, {
            duration: 2000,
          })
        }
      }

      // Show error toast if message is new
      if (flash?.errors) {
        const errorMessage = formatErrors(flash.errors)
        const messageKey = `error:${errorMessage}`
        if (!shownMessages.has(messageKey)) {
          shownMessages.add(messageKey)
          toast.error(errorMessage, {
            duration: 2000,
          })
        }
      }
    }, 100)
  })

  // Format error messages
  function formatErrors(errors: any): string {
    if (typeof errors === 'string') return errors
    if (Array.isArray(errors)) return errors.join(', ')
    if (typeof errors === 'object' && errors.general) {
      return errors.general.join(', ')
    }
    if (typeof errors === 'object') {
      return Object.entries(errors)
        .flatMap(([field, messages]: [string, any]) => messages)
        .join(', ')
    }
    return 'An error occurred'
  }
</script>
<script lang="ts">
  import { router, page } from '@inertiajs/svelte'
  import { Toaster } from '$lib/components/ui/sonner/index.js';
  import { toast } from 'svelte-sonner'
  import { onMount } from 'svelte'
  import SidebarLayout from './sidebar_layout.svelte'
  import TopbarLayout from './topbar_layout.svelte'

  let { children, routes } = $props()

  // Get user from shared data
  let user = $derived($page.props.user)

  // Handle flash messages globally in layout
  onMount(() => {
    const flash = $page.props.flash as { success?: string; errors?: any }

    if (flash?.success) {
      toast.success(flash.success, {
        duration: 2000,
      })
    }

    if (flash?.errors) {
      const errorMessage = typeof flash.errors === 'string'
        ? flash.errors
        : Array.isArray(flash.errors)
        ? flash.errors.join(', ')
        : typeof flash.errors === 'object' && flash.errors.general
        ? flash.errors.general.join(', ')
        : typeof flash.errors === 'object'
        ? Object.entries(flash.errors).flatMap(([field, messages]: [string, any]) => messages).join(', ')
        : 'An error occurred'

      toast.error(errorMessage, {
        duration: 2000,
      })
    }
  })

  function handleLogout() {
    router.post('/logout', {}, {
      onFinish: () => {
        // Optional: Add any cleanup logic here
      }
    })
  }

</script>

{#if user != null }
<SidebarLayout>
  {@render children()}
</SidebarLayout>
{:else}
  <TopbarLayout routes={routes}>
  {@render children()}
  </TopbarLayout>
{/if}

<Toaster position="bottom-left" />

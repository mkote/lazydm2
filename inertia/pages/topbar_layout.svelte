<script lang="ts">
  import { inertia, router, page } from '@inertiajs/svelte'
  import { Button } from "$lib/components/ui/button/index.js";
  import { Toaster } from '$lib/components/ui/sonner/index.js';
  import { toast } from 'svelte-sonner'
  import { onMount } from 'svelte'

  let { children } = $props()

  // Get user from shared data
  let user: any = $derived($page.props.user)
  let routes: any = $derived($page.props.routes)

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
        ? Object.entries(flash.errors).flatMap(([_, messages]: [string, any]) => messages).join(', ')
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

<main class="min-h-screen bg-background">
  <header class="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div class="container mx-auto flex h-16 items-center justify-between px-4">
      <!-- Logo/Title Section -->
      <div class="flex items-center">
        <a use:inertia href="/" class="flex items-center space-x-2">
          <i class="fa-solid fa-dice-d20 text-2xl text-primary"></i>
          <span class="text-2xl font-bold text-primary">LazyDM</span>
        </a>
      </div>

      <!-- Navigation Buttons -->
      <div class="flex items-center space-x-4">
        {#if user}
          <!-- Logged in user -->
          <span class="text-sm text-muted-foreground">
            Welcome, {user.username}!
          </span>
          <Button
            variant="outline"
            class="text-sm"
            onclick={handleLogout}
          >
            Logout
          </Button>
        {:else}
          <!-- Not logged in -->
          {#if routes.register}
            <a use:inertia href={routes.register}>
              <Button variant="outline" class="text-sm">
                Register
              </Button>
            </a>
          {/if}
          {#if routes.login}
            <a use:inertia href={routes.login}>
              <Button class="text-sm">
                Login
              </Button>
            </a>
          {/if}
        {/if}
      </div>
    </div>
  </header>

  <article class="container mx-auto px-4 py-6">
    {@render children()}
  </article>

  <!-- Sonner Toast Container -->
  <Toaster position="bottom-left" />
</main>

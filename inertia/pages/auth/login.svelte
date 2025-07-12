<script lang="ts">
  import Layout from '../layout.svelte'
  import { router, inertia } from '@inertiajs/svelte'
  import { Button } from '$lib/components/ui/button/index.js'
  import { Input } from '$lib/components/ui/input/index.js'
  import { Label } from '$lib/components/ui/label/index.js'
  import * as Card from '$lib/components/ui/card/index.js'
  import * as Alert from '$lib/components/ui/alert/index.js'
  let { errors = {}, routes } = $props()

  let form = {
    email: '',
    password: ''
  }

  let isLoading = false

  let hasErrors = $derived(Object.keys(errors).length > 0)

  function handleSubmit(event: Event) {
    event.preventDefault()
    isLoading = true
    
    router.post(routes.login, form, {
      onFinish: () => {
        isLoading = false
      },
      onError: () => {
        isLoading = false
      }
    })
  }

  function getFieldError(field: string): boolean {
    return errors && (errors[field] || errors.general)
  }
</script>

<svelte:head>
  <title>Login - LazyDM</title>
</svelte:head>

<Layout routes={routes}>
<div class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-md w-full space-y-8">
    <Card.Root class="w-full">
      <Card.Header class="space-y-1">
        <Card.Title class="text-2xl font-bold text-center">Welcome back</Card.Title>
        <Card.Description class="text-center">
          Enter your credentials to access your LazyDM account
        </Card.Description>
      </Card.Header>

      <Card.Content class="space-y-4">
        {#if hasErrors}
          <Alert.Root variant="destructive">
            <Alert.Description>
              {#if errors.general}
                {errors.general[0]}
              {:else}
                Please fix the following errors:
                <ul class="mt-2 list-disc list-inside">
                  {#each Object.entries(errors) as [field, messages]}
                    {#each messages as message}
                      <li>{message}</li>
                    {/each}
                  {/each}
                </ul>
              {/if}
            </Alert.Description>
          </Alert.Root>
        {/if}

        <form on:submit={handleSubmit} class="space-y-4">
          <div class="space-y-2">
            <Label for="email">Email</Label>
            <Input
              id="email"
              type="email"
              bind:value={form.email}
              required
              class={getFieldError('email') ? 'border-red-500 focus:border-red-500' : ''}
              placeholder="Enter your email"
            />
          </div>

          <div class="space-y-2">
            <Label for="password">Password</Label>
            <Input
              id="password"
              type="password"
              bind:value={form.password}
              required
              class={getFieldError('password') ? 'border-red-500 focus:border-red-500' : ''}
              placeholder="Enter your password"
            />
          </div>

          <Button type="submit" class="w-full" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>
      </Card.Content>

      <Card.Footer>
        <div class="text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <a use:inertia href={routes.register} class="font-medium text-blue-600 hover:text-blue-500">
            Create one
          </a>
        </div>
      </Card.Footer>
    </Card.Root>
  </div>
</div>
</Layout>
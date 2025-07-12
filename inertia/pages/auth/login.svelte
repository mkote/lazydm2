<script lang="ts">
  import Layout from '../layout.svelte'
  import { inertia, useForm } from '@inertiajs/svelte'
  import { Button } from '$lib/components/ui/button/index.js'
  import { Input } from '$lib/components/ui/input/index.js'
  import { Label } from '$lib/components/ui/label/index.js'
  import * as Card from '$lib/components/ui/card/index.js'
  import * as Alert from '$lib/components/ui/alert/index.js'

  let { routes } = $props()

  // Use Inertia.js form helper
  let form = useForm({
    email: '',
    password: ''
  })

  function handleSubmit(event: Event) {
    event.preventDefault()
    form.post(routes.login)
  }

  function getFieldError(field: string): boolean {
    return form.errors[field] !== undefined
  }

  let hasValidationErrors = $derived(form.hasErrors)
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
        {#if hasValidationErrors}
          <Alert.Root variant="destructive">
            <Alert.Title>Please fix the following errors:</Alert.Title>
            <Alert.Description>
              <ul class="mt-2 list-disc list-inside space-y-1">
                {#each Object.entries(form.errors) as [field, error]}
                  <li><strong>{field}:</strong> {error}</li>
                {/each}
              </ul>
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

          <Button type="submit" class="w-full" disabled={form.processing}>
            {form.processing ? 'Signing in...' : 'Sign in'}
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

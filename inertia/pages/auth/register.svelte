<script lang="ts">
  import Layout from '../layout.svelte'
  import { inertia, useForm, router } from '@inertiajs/svelte'
  import { Button } from '$lib/components/ui/button/index.js'
  import { Input } from '$lib/components/ui/input/index.js'
  import { Label } from '$lib/components/ui/label/index.js'
  import * as Card from '$lib/components/ui/card/index.js'
  import * as Alert from '$lib/components/ui/alert/index.js'

  let { routes } = $props()

  // Use Inertia.js form helper
  let form = useForm({
    email: '',
    username: '',
    password: '',
    password_confirmation: ''
  })

  function handleSubmit(event: Event) {
    event.preventDefault()
    $form.post(routes.register)
  }
</script>

<svelte:head>
  <title>Register - LazyDM</title>
</svelte:head>
<Layout routes={routes}>
<div class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-md w-full space-y-8">
    <Card.Root class="w-full">
      <Card.Header class="space-y-1">
        <Card.Title class="text-2xl font-bold text-center">Create an account</Card.Title>
        <Card.Description class="text-center">
          Enter your details to create your LazyDM account
        </Card.Description>
      </Card.Header>

      <Card.Content class="space-y-4">
        <form onsubmit={handleSubmit} class="space-y-4">
          <div class="space-y-2">
            <Label for="email">Email</Label>
            <Input
              id="email"
              type="email"
              bind:value={$form.email}
              required
              class={$form.errors.email ? 'border-red-500 focus:border-red-500' : ''}
              placeholder="Enter your email"
            />
            {#if $form.errors.email}
              <div class="text-sm text-red-600">{$form.errors.email}</div>
            {/if}
          </div>

          <div class="space-y-2">
            <Label for="username">Username</Label>
            <Input
              id="username"
              type="text"
              bind:value={$form.username}
              required
              class={$form.errors.username ? 'border-red-500 focus:border-red-500' : ''}
              placeholder="Choose a username"
            />
            {#if $form.errors.username}
              <div class="text-sm text-red-600">{$form.errors.username}</div>
            {/if}
          </div>

          <div class="space-y-2">
            <Label for="password">Password</Label>
            <Input
              id="password"
              type="password"
              bind:value={$form.password}
              required
              class={$form.errors.password ? 'border-red-500 focus:border-red-500' : ''}
              placeholder="Enter your password"
            />
            {#if $form.errors.password}
              <div class="text-sm text-red-600">{$form.errors.password}</div>
            {/if}
          </div>

          <div class="space-y-2">
            <Label for="password_confirmation">Confirm Password</Label>
            <Input
              id="password_confirmation"
              type="password"
              bind:value={$form.password_confirmation}
              required
              class={$form.errors.password_confirmation ? 'border-red-500 focus:border-red-500' : ''}
              placeholder="Confirm your password"
            />
            {#if $form.errors.password_confirmation}
              <div class="text-sm text-red-600">{$form.errors.password_confirmation}</div>
            {/if}
          </div>

          <Button type="submit" class="w-full" disabled={$form.processing}>
            {$form.processing ? 'Creating account...' : 'Create account'}
          </Button>
        </form>
      </Card.Content>

      <Card.Footer>
        <div class="text-center text-sm text-gray-600">
          Already have an account?{' '}
          <a use:inertia href={routes.login} class="font-medium text-blue-600 hover:text-blue-500">
            Sign in
          </a>
        </div>
      </Card.Footer>
    </Card.Root>
  </div>
</div>
</Layout>

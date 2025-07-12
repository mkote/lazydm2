<script lang="ts">
  import Layout from './layout.svelte';
  import { type InferPageProps } from '@adonisjs/inertia/types'
  import type HomeController from '#controllers/home_controller'
  import { inertia } from '@inertiajs/svelte'

  import { Button } from "$lib/components/ui/button/index.js";
  import * as Card from "$lib/components/ui/card/index.js";

  let { greeting, routes }: InferPageProps<HomeController, 'show'> = $props()
</script>
<svelte:head>
  <title>Homepage</title>
</svelte:head>
<Layout routes={routes}>

  <h1>Welcome</h1>
  <p>Hello there, welcome to your first Inertia app!</p>
  <p>Here is the data passed from the server: { greeting }</p>
  <p>Here is an example shadcn-svelte component:</p>
<Card.Root class="w-full max-w-sm">
  <Card.Header>
    <Card.Title>Authentication</Card.Title>
    <Card.Description
      >Access your LazyDM account or create a new one</Card.Description
    >
  </Card.Header>
  <Card.Content>
    <div class="flex flex-col gap-4">
      <p class="text-sm text-gray-600">
        Welcome to LazyDM! Please sign in to continue or create a new account.
      </p>
    </div>
  </Card.Content>
  <Card.Footer class="flex-col gap-2">
    <a use:inertia href={routes.login} class="w-full">
      <Button class="w-full">Sign In</Button>
    </a>
    <a use:inertia href={routes.register} class="w-full">
      <Button variant="outline" class="w-full">Create Account</Button>
    </a>
  </Card.Footer>
</Card.Root>
</Layout>

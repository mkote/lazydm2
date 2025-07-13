<script lang="ts">
  import Layout from './layout.svelte';
  import { type InferPageProps } from '@adonisjs/inertia/types'
  import type HomeController from '#controllers/home_controller'
  let { greeting, routes }: InferPageProps<HomeController, 'show'> = $props()
</script>
<svelte:head>
  <title>Homepage</title>
</svelte:head>
<Layout routes={routes}>

  <h1>Welcome</h1>
  <p>Hello there, welcome to your first Inertia app!</p>
  <p>Here is the data passed from the server: { greeting }</p>
</Layout>

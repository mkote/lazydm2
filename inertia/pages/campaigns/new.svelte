<script lang="ts">
  import Layout from '../layout.svelte'
  import { inertia, useForm, router } from '@inertiajs/svelte'
  import { Button } from '$lib/components/ui/button/index.js'
  import { Input } from '$lib/components/ui/input/index.js'
  import { Label } from '$lib/components/ui/label/index.js'
  import * as Card from '$lib/components/ui/card/index.js'

  let { routes } = $props()

  // Use Inertia.js form helper
  let form = useForm({
    name: '',
    system: 'dnd5e'
  })

  function handleSubmit(event: Event) {
    event.preventDefault()
    $form.post(routes.store)
  }
</script>

<svelte:head>
  <title>New Campaign - LazyDM</title>
</svelte:head>

<Layout routes={routes}>
  <div class="max-w-2xl mx-auto py-8 px-4">
    <Card.Root>
      <Card.Header>
        <Card.Title class="text-2xl font-bold">Create New Campaign</Card.Title>
        <Card.Description>
          Set up a new campaign to start your adventure
        </Card.Description>
      </Card.Header>

      <Card.Content>
        <form onsubmit={handleSubmit} class="space-y-6">
          <div class="space-y-2">
            <Label for="name">Campaign Name</Label>
            <Input
              id="name"
              type="text"
              bind:value={$form.name}
              required
              class={$form.errors.name ? 'border-red-500 focus:border-red-500' : ''}
              placeholder="Enter campaign name"
            />
            {#if $form.errors.name}
              <div class="text-sm text-red-600">{$form.errors.name}</div>
            {/if}
          </div>

          <div class="space-y-2">
            <Label for="system">Game System</Label>
            <Input
              id="system"
              type="text"
              bind:value={$form.system}
              readonly
              class={$form.errors.system ? 'border-red-500 focus:border-red-500' : 'bg-muted'}
              placeholder="Dungeons & Dragons 5e"
            />
            <div class="text-sm text-muted-foreground">
              Currently only D&D 5e is supported. More systems coming soon!
            </div>
            {#if $form.errors.system}
              <div class="text-sm text-red-600">{$form.errors.system}</div>
            {/if}
          </div>

          <div class="flex gap-4 pt-4">
            <Button type="submit" disabled={$form.processing}>
              {$form.processing ? 'Creating...' : 'Create Campaign'}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onclick={() => window.history.back()}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card.Content>
    </Card.Root>
  </div>
</Layout>
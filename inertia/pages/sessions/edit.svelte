<script lang="ts">
  import Layout from '../layout.svelte'
  import { inertia, router } from '@inertiajs/svelte'
  import { Button } from '$lib/components/ui/button/index.js'
  import * as Card from '$lib/components/ui/card/index.js'
  import { Input } from '$lib/components/ui/input/index.js'
  import { Label } from '$lib/components/ui/label/index.js'
  import { Textarea } from '$lib/components/ui/textarea/index.js'
  import { ArrowLeft, Save } from 'lucide-svelte'

  let { session, routes } = $props()

  let form = $state({
    title: session.title || '',
    sessionNumber: session.sessionNumber || 1,
    summary: session.summary || '',
    artwork: session.artwork || '',
  })
</script>

<svelte:head>
  <title>Edit {session.title} - LazyDM</title>
</svelte:head>

<Layout>
  <div class="py-8 px-4 max-w-2xl mx-auto">
    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-3xl font-bold">Edit Session</h1>
        <p class="text-muted-foreground mt-1">Session {session.sessionNumber}</p>
      </div>
      <Button variant="outline" onclick={() => window.history.back()}>
        <ArrowLeft class="h-4 w-4 mr-2" />
        Back
      </Button>
    </div>

    <!-- Session Edit Form -->
    <Card.Root>
      <Card.Header>
        <Card.Title>Session Details</Card.Title>
        <Card.Description>
          Update the details for this game session.
        </Card.Description>
      </Card.Header>
      <Card.Content class="space-y-6">
        <!-- Title -->
        <div class="space-y-2">
          <Label for="title">Title</Label>
          <Input
            id="title"
            bind:value={form.title}
            placeholder="Enter session title"
            required
          />
        </div>

        <!-- Session Number -->
        <div class="space-y-2">
          <Label for="sessionNumber">Session Number</Label>
          <Input
            id="sessionNumber"
            type="number"
            bind:value={form.sessionNumber}
            min="1"
            required
          />
        </div>

        <!-- Summary -->
        <div class="space-y-2">
          <Label for="summary">Summary</Label>
          <Textarea
            id="summary"
            bind:value={form.summary}
            placeholder="Brief summary of what happened in this session..."
            rows="4"
          />
        </div>

        <!-- Artwork URL -->
        <div class="space-y-2">
          <Label for="artwork">Artwork URL</Label>
          <Input
            id="artwork"
            bind:value={form.artwork}
            placeholder="https://example.com/session-artwork.jpg"
          />
        </div>
      </Card.Content>
      <Card.Footer class="flex justify-between">
        <Button variant="outline" onclick={() => window.history.back()}>
          Cancel
        </Button>
        <Button class="gap-2" onclick={() => {}}>
          <Save class="h-4 w-4" />
          Save Changes
        </Button>
      </Card.Footer>
    </Card.Root>

    <!-- Placeholder Note -->
    <div class="mt-8 p-4 bg-muted/30 rounded-lg">
      <p class="text-sm text-muted-foreground">
        <strong>Note:</strong> This is a placeholder edit page. The save functionality will be implemented in a future update.
      </p>
    </div>
  </div>
</Layout>
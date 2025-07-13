<script lang="ts">
  import Layout from '../layout.svelte'
  import { inertia } from '@inertiajs/svelte'
  import { Button } from '$lib/components/ui/button/index.js'
  import * as Card from '$lib/components/ui/card/index.js'
  import { Badge } from '$lib/components/ui/badge/index.js'

  let { campaign, routes } = $props()
</script>

<svelte:head>
  <title>{campaign.name} - LazyDM</title>
</svelte:head>

<Layout>
  <div class="max-w-4xl mx-auto py-8 px-4">
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-3xl font-bold">{campaign.name}</h1>
        <div class="flex items-center gap-2 mt-2">
          <Badge variant="secondary">{campaign.system}</Badge>
          <span class="text-sm text-muted-foreground">
            Created {new Date(campaign.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      <Button variant="outline" onclick={() => window.history.back()}>
        Back
      </Button>
    </div>

    <div class="grid gap-6">
      <Card.Root>
        <Card.Header>
          <Card.Title>Campaign Overview</Card.Title>
          <Card.Description>
            Welcome to your campaign dashboard. This is where you'll manage all aspects of your adventure.
          </Card.Description>
        </Card.Header>
        <Card.Content>
          <div class="text-center py-12 text-muted-foreground">
            <h3 class="text-lg font-semibold mb-2">Campaign features coming soon!</h3>
            <p>This is a placeholder page. Future features will include:</p>
            <ul class="list-disc list-inside mt-4 space-y-1">
              <li>Session management</li>
              <li>Character tracking</li>
              <li>World building tools</li>
              <li>Story notes and secrets</li>
              <li>Monster and item databases</li>
            </ul>
          </div>
        </Card.Content>
      </Card.Root>
    </div>
  </div>
</Layout>
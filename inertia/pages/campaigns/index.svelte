<script lang="ts">
  import Layout from '../layout.svelte'
  import { inertia } from '@inertiajs/svelte'
  import { Button } from '$lib/components/ui/button/index.js'
  import * as Card from '$lib/components/ui/card/index.js'
  import { Badge } from '$lib/components/ui/badge/index.js'

  let { campaigns, routes } = $props()
</script>

<svelte:head>
  <title>Campaigns - LazyDM</title>
</svelte:head>

<Layout>
  <div class="max-w-6xl mx-auto py-8 px-4">
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-3xl font-bold">Your Campaigns</h1>
        <p class="text-muted-foreground">Manage your D&D campaigns and adventures</p>
      </div>
      <Button onclick={() => window.location.href = routes.new}>
        New Campaign
      </Button>
    </div>

    {#if campaigns.length === 0}
      <Card.Root class="text-center py-12">
        <Card.Content>
          <h3 class="text-lg font-semibold mb-2">No campaigns yet</h3>
          <p class="text-muted-foreground mb-4">
            Create your first campaign to start your adventure!
          </p>
          <Button onclick={() => window.location.href = routes.new}>
            Create Your First Campaign
          </Button>
        </Card.Content>
      </Card.Root>
    {:else}
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {#each campaigns as campaign}
          <Card.Root class="hover:shadow-md transition-shadow cursor-pointer" onclick={() => window.location.href = `/campaigns/${campaign.id}`}>
            <Card.Header>
              <div class="flex items-start justify-between">
                <Card.Title class="text-lg">{campaign.name}</Card.Title>
                <Badge variant="secondary">{campaign.system}</Badge>
              </div>
            </Card.Header>
            <Card.Content>
              <p class="text-sm text-muted-foreground">
                Created {new Date(campaign.createdAt).toLocaleDateString()}
              </p>
            </Card.Content>
          </Card.Root>
        {/each}
      </div>
    {/if}
  </div>
</Layout>

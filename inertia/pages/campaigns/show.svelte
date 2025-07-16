<script lang="ts">
  import Layout from '../layout.svelte'
  import { inertia, Link, router } from '@inertiajs/svelte'
  import { Button } from '$lib/components/ui/button/index.js'
  import * as Card from '$lib/components/ui/card/index.js'
  import { Badge } from '$lib/components/ui/badge/index.js'
  import { Plus, Image, Calendar } from 'lucide-svelte'
  import { type InferPageProps } from '@adonisjs/inertia/types'
  import type CampaignsController from '#controllers/campaigns_controller'

  let { campaign, sessions = [], routes }: InferPageProps<CampaignsController, 'show'> = $props()

  function createSession() {
    router.post(routes.createSession)
  }
</script>

<svelte:head>
  <title>{campaign.name} - LazyDM</title>
</svelte:head>

<Layout>
  <div class="py-8 px-4">
    <!-- Campaign Header -->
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

    <!-- Campaign Opening -->
    {#if campaign.opening}
      <div class="mb-8">
        <div class="bg-muted/30 rounded-lg p-4">
          <p class="text-sm text-muted-foreground leading-relaxed italic">
            {campaign.opening}
          </p>
        </div>
      </div>
    {/if}

    <!-- Sessions Section -->
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-semibold">Game Sessions</h2>
        <Button class="gap-2" onclick={createSession}>
          <Plus class="h-4 w-4" />
          New Session
        </Button>
      </div>

      {#if sessions.length === 0}
        <Card.Root>
          <Card.Content class="pt-6">
            <div class="text-center py-12">
              <Calendar class="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 class="text-lg font-semibold mb-2">No sessions yet</h3>
              <p class="text-muted-foreground mb-4">
                Start your adventure by creating your first game session.
              </p>
              <Button onclick={createSession}>
                <Plus class="h-4 w-4 mr-2" />
                Create First Session
              </Button>
            </div>
          </Card.Content>
        </Card.Root>
      {:else}
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {#each sessions as session}
          <Link href={ session.edit_url }>
            <Card.Root class="hover:shadow-md transition-shadow cursor-pointer overflow-hidden p-0">
              <!-- Session Artwork -->
              <div class="h-32 bg-muted relative">
                {#if session.artwork}
                  <img
                    src={session.artwork}
                    alt="Session artwork for {session.title}"
                    class="w-full h-full object-cover"
                  />
                {:else}
                  <div class="w-full h-full flex items-center justify-center">
                    <Image class="h-12 w-12 text-muted-foreground/30" />
                  </div>
                {/if}
              </div>

              <div class="px-4 pt-2 pb-4 space-y-1">
                <h3 class="text-base font-semibold">
                  Session {session.sessionNumber}: {session.title}
                </h3>

                <!-- Session Summary -->
                {#if session.summary}
                  <p class="text-sm text-muted-foreground line-clamp-2">
                    {session.summary}
                  </p>
                {/if}
              </div>
            </Card.Root>
          </Link>
          {/each}
        </div>
      {/if}
    </div>

  </div>
</Layout>

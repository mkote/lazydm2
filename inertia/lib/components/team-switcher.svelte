<script lang="ts">
	import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
	import * as Sidebar from "$lib/components/ui/sidebar/index.js";
	import { useSidebar } from "$lib/components/ui/sidebar/index.js";
	import { router, page } from '@inertiajs/svelte'
	import ChevronsUpDownIcon from "@lucide/svelte/icons/chevrons-up-down";
	import PlusIcon from "@lucide/svelte/icons/plus";

	// This should be `Component` after @lucide/svelte updates types
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	let { teams, campaigns }: { teams: { name: string; logo: any; plan: string; url?: string }[]; campaigns: any[] } = $props();
	const sidebar = useSidebar();
	
	// Get current URL for active team matching
	let currentUrl = $derived($page.url);

	let activeTeam = $derived.by(() => {
		if (!teams || teams.length === 0) return null;
		
		// Try to find a team that matches the current URL
		const matchingTeam = teams.find(team => team.url && currentUrl === team.url);
		
		// Return matching team or default to first team
		return matchingTeam || teams[0];
	});

	function handleAddCampaign() {
		router.get('/campaigns/create')
	}

	function selectCampaign(team: any) {
		if (team.url) {
			router.get(team.url)
		}
	}
</script>

<Sidebar.Menu>
	<Sidebar.MenuItem>
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<Sidebar.MenuButton
						{...props}
						size="lg"
						class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
					>
						{#if activeTeam}
						<div
							class="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg"
						>
							{#if activeTeam.logo}
								<svelte:component this={activeTeam.logo} class="size-4" />
							{:else}
								<PlusIcon class="size-4" />
							{/if}
						</div>
						<div class="grid flex-1 text-left text-sm leading-tight">
							<span class="truncate font-medium">
								{activeTeam.name || 'Unknown Campaign'}
							</span>
							<span class="truncate text-xs">{activeTeam.plan || 'Campaign'}</span>
						</div>
						{:else}
						<div
							class="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg"
						>
							<PlusIcon class="size-4" />
						</div>
						<div class="grid flex-1 text-left text-sm leading-tight">
							<span class="truncate font-medium">No Campaign</span>
							<span class="truncate text-xs">Click to create</span>
						</div>
						{/if}
						<ChevronsUpDownIcon class="ml-auto" />
					</Sidebar.MenuButton>
				{/snippet}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content
				class="w-(--bits-dropdown-menu-anchor-width) min-w-56 rounded-lg"
				align="start"
				side={sidebar.isMobile ? "bottom" : "right"}
				sideOffset={4}
			>
				<DropdownMenu.Label class="text-muted-foreground text-xs">Teams</DropdownMenu.Label>
				{#each teams as team, index (team.name)}
					<DropdownMenu.Item onSelect={() => selectCampaign(team)} class="gap-2 p-2">
						<div class="flex size-6 items-center justify-center rounded-md border">
							<svelte:component this={team.logo} class="size-3.5 shrink-0" />
						</div>
						{team.name}
						<DropdownMenu.Shortcut>⌘{index + 1}</DropdownMenu.Shortcut>
					</DropdownMenu.Item>
				{/each}
				<DropdownMenu.Separator />
				<DropdownMenu.Item onSelect={handleAddCampaign} class="gap-2 p-2">
					<div
						class="flex size-6 items-center justify-center rounded-md border bg-transparent"
					>
						<PlusIcon class="size-4" />
					</div>
					<div class="text-muted-foreground font-medium">Add campaign</div>
				</DropdownMenu.Item>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</Sidebar.MenuItem>
</Sidebar.Menu>

<script lang="ts" module>
	import BookOpenIcon from "@lucide/svelte/icons/book-open";
</script>

<script lang="ts">
	import NavMain from "./nav-main.svelte";
	import NavUser from "./nav-user.svelte";
	import TeamSwitcher from "./team-switcher.svelte";
	import * as Sidebar from "$lib/components/ui/sidebar/index.js";
	import type { ComponentProps } from "svelte";
  import { page } from "@inertiajs/svelte"

	let {
		ref = $bindable(null),
		collapsible = "icon",
		sidemenu,
		...restProps
	}: ComponentProps<typeof Sidebar.Root> & { sidemenu?: any } = $props();

  let { user }: any = $derived($page.props.user)

	// Transform campaigns for TeamSwitcher (maps to teams structure)
	const teams = $derived(sidemenu?.campaigns?.length > 0 ? sidemenu.campaigns.map((campaign: any) => ({
		id: campaign.id,
		name: campaign.name,
		logo: BookOpenIcon, // Use the existing BookOpenIcon from module script
		plan: "Campaign",
		url: campaign.url
	})) : [
		// Fallback if no campaigns
		{
			id: "no-campaign",
			name: "No Campaign",
			logo: BookOpenIcon,
			plan: "Default"
		}
	]);
</script>

<Sidebar.Root {collapsible} {...restProps}>
	<Sidebar.Header>
		<TeamSwitcher teams={teams} campaigns={sidemenu?.campaigns || []} />
	</Sidebar.Header>
	<Sidebar.Content>
		<NavMain items={sidemenu?.navMain || []} />
	</Sidebar.Content>
	<Sidebar.Footer>
		<NavUser user={user} />
	</Sidebar.Footer>
	<Sidebar.Rail />
</Sidebar.Root>

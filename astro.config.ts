import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightSidebarTopics from 'starlight-sidebar-topics';
import starlightLinksValidator from 'starlight-links-validator';

const legacyRedirects = {
	'/docs/voidchest': '/voidchest/',
	'/docs/voidchest/api': '/voidchest/api/',
	'/docs/voidchest/api/getting-started': '/voidchest/api/getting-started/',
	'/docs/voidchest/configuration': '/voidchest/configuration/',
	'/docs/voidchest/configuration/configuration': '/voidchest/configuration/config/',
	'/docs/voidchest/configuration/voidchest-type-config': '/voidchest/configuration/voidchest-type/',
	'/docs/voidchest/configuration/voidchest-shops': '/voidchest/configuration/shops/',
	'/docs/voidchest/configuration/voidchest-upgrades': '/voidchest/configuration/upgrades/',
	'/docs/voidchest/configuration/voidchest-guis-configuration': '/voidchest/configuration/guis/',
	'/docs/voidchest/configuration/permissions': '/voidchest/configuration/permissions/',
};

export default defineConfig({
	site: 'https://docs.shulkerlabs.com',
	redirects: legacyRedirects,
	integrations: [
		starlight({
			title: 'ShulkerLabs Docs',
			logo: { src: './src/assets/logo.png', alt: '' },
			favicon: '/favicon.ico',
			head: [
				{ tag: 'link', attrs: { rel: 'icon', href: '/icon-192.png', type: 'image/png', sizes: '192x192' } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
				{ tag: 'link', attrs: { rel: 'manifest', href: '/site.webmanifest' } },
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#17151e' } },
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://docs.shulkerlabs.com/og-image.png' } },
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: 'ShulkerLabs logo' } },
			],
			description: 'Documentation for VoidChest, BuildersWand, MythicInventories and ItemBanner.',
			social: [
				{ icon: 'discord', label: 'ShulkerLabs Discord', href: 'https://discordapp.com/invite/aBtBQFFWQB' },
				{ icon: 'github', label: 'ShulkerLabs on GitHub', href: 'https://github.com/ShulkerLabs/' },
				{ icon: 'github', label: 'heypr on GitHub', href: 'https://github.com/heypr' },
			],
			customCss: [
				'@fontsource/poppins/400.css',
				'@fontsource/poppins/500.css',
				'@fontsource/poppins/600.css',
				'@fontsource/jetbrains-mono/400.css',
				'./src/styles/custom.css',
			],
			components: {
				Sidebar: './src/components/overrides/Sidebar.astro',
				Footer: './src/components/overrides/Footer.astro',
				ThemeProvider: './src/components/overrides/ThemeProvider.astro',
				ThemeSelect: './src/components/overrides/ThemeSelect.astro',
			},
			lastUpdated: false,
			plugins: [
				starlightSidebarTopics([
					{
						id: 'voidchest',
						label: 'VoidChest',
						link: '/voidchest/',
						icon: 'star',
						items: [
							{ label: 'Introduction', slug: 'voidchest' },
							{
								label: 'Configuration',
								items: [
									{ label: 'Overview', slug: 'voidchest/configuration' },
									{ label: 'Plugin configuration', slug: 'voidchest/configuration/config' },
									{ label: 'VoidChest type', slug: 'voidchest/configuration/voidchest-type' },
									{ label: 'Shops', slug: 'voidchest/configuration/shops' },
									{ label: 'Upgrades', slug: 'voidchest/configuration/upgrades' },
									{ label: 'GUIs', slug: 'voidchest/configuration/guis' },
									{ label: 'Permissions', slug: 'voidchest/configuration/permissions' },
								],
							},
							{
								label: 'Development',
								items: [
									{ label: 'VoidChest API', slug: 'voidchest/api' },
									{ label: 'Getting started', slug: 'voidchest/api/getting-started' },
								],
							},
						],
					},
					{
						id: 'builderswand',
						label: 'BuildersWand',
						link: '/builderswand/',
						icon: 'pen',
						items: [
							{ label: 'Introduction', slug: 'builderswand' },
							{ label: 'Commands & permissions', slug: 'builderswand/commands-permissions' },
							{
								label: 'Configuration',
								items: [
									{ label: 'config.yml', slug: 'builderswand/configuration/config' },
									{ label: 'messages.yml', slug: 'builderswand/configuration/messages' },
								],
							},
							{ label: 'Development', items: [{ label: 'API', slug: 'builderswand/api' }] },
						],
					},
					{
						id: 'mythicinventories',
						label: 'MythicInventories',
						link: '/mythicinventories/',
						icon: 'list-format',
						items: [
							{ label: 'Introduction', slug: 'mythicinventories' },
							{ label: 'Usage', slug: 'mythicinventories/usage' },
							{ label: 'Options', slug: 'mythicinventories/options' },
							{ label: 'Item components', slug: 'mythicinventories/item-components' },
							{ label: 'Mechanics', slug: 'mythicinventories/mechanics' },
							{ label: 'Mob inventories', slug: 'mythicinventories/mob-inventories' },
							{ label: 'Commands & permissions', slug: 'mythicinventories/commands' },
						],
					},
					{
						id: 'itembanner',
						label: 'ItemBanner',
						link: '/itembanner/',
						icon: 'padlock',
						items: [
							{ label: 'Introduction', slug: 'itembanner' },
							{ label: 'Commands & permissions', slug: 'itembanner/commands-permissions' },
							{ label: 'Configuration', slug: 'itembanner/configuration' },
						],
					},
				], { exclude: ['/'] }),
				starlightLinksValidator(),
			],
		}),
	],
});

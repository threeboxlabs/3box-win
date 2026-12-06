import { defineConfig } from 'cf/config';

// Static assets only: `cf deploy ./public`.
export default defineConfig({
	accountId: '5d4686ac2f240572519af665b6dd340b',
	worker: {
		name: '3box-win',
		compatibilityDate: '2026-12-01',
		domains: ['3box.win'],
		assets: { htmlHandling: 'auto-trailing-slash' }
	}
});

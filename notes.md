

svelte.config.ts
```javascript
export default {
	kit: {
		experimental: {
			remoteFunctions: true,
		}
	},
    compilerOptions: {
		experimental: {
			async: true
		}
	}
};```
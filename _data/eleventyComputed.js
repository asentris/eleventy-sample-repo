export default {
	schemaorg: {
	"@context": "https://schema.org",
	"@graph": [
		{
		"@type": "WebPage",
		// Function nested under array element:
		name: (data) => data?.client?.name ?? "NOPE"
		}
	]
	}
};
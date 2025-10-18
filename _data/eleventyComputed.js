export default {
	schemaorg: {
		"works": (data) => data?.homepage?.title,
		"array": [
			{
				"doesnt_work": (data) => data?.homepage?.title,
				"works": "{{ homepage.title }}",
			},
		],
		"obj": {
			"works1": (data) => data?.homepage?.title,
			"works2": "{{ homepage.title }}",
		},
	},
}

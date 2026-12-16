ServerEvents.recipes(event => {
	const woodTypes = [
		'oak',
		'spruce',
		'birch',
		'jungle',
		'acacia',
		'dark_oak',
		'mangrove',
		'cherry'
	];

	function woodRecipes(woodType, logSuffix, woodSuffix) {
		event.shapeless(
			`4x minecraft:${woodType}_planks`,
			[`minecraft:${woodType}_${logSuffix}`]
		);

		event.shapeless(
			`4x minecraft:${woodType}_planks`,
			[`minecraft:stripped_${woodType}_${logSuffix}`]
		);

		if(woodSuffix == undefined) {
			return;
		}

		event.shapeless(
			`16x minecraft:${woodType}_planks`,
			[`minecraft:${woodType}_${woodSuffix}`]
		);

		event.shapeless(
			`16x minecraft:${woodType}_planks`,
			[`minecraft:stripped_${woodType}_${woodSuffix}`]
		);

		event.shaped(
			`minecraft:${woodType}_${woodSuffix}`,
			[
				`AA`,
				`AA`
			],
			{ A: `minecraft:${woodType}_${logSuffix}` }
		);

		event.shapeless(
			`4x minecraft:${woodType}_${logSuffix}`,
			[`minecraft:${woodType}_${woodSuffix}`]
		);

		event.shaped(
			`minecraft:stripped_${woodType}_${woodSuffix}`,
			[
				`AA`,
				`AA`
			],
			{ A: `minecraft:stripped_${woodType}_${logSuffix}` }
		);

		event.shapeless(
			`4x minecraft:stripped_${woodType}_${logSuffix}`,
			[`minecraft:stripped_${woodType}_${woodSuffix}`]
		);
	}

	woodTypes.forEach(woodType => {
		woodRecipes(woodType, 'log', 'wood');
	});

	const fungusTypes = [
		'crimson',
		'warped',
	];

	fungusTypes.forEach(fungusType => {
		woodRecipes(fungusType, 'stem', 'hyphae');
	});

	woodRecipes('bamboo', 'block');

	event.shaped(
		'minecraft:bamboo_block',
		[
			'AA',
			'AA'
		],
		{ A: 'minecraft:bamboo' }
	);

	event.shaped(
		'8x minecraft:stick',
		[
			'A ',
			'A '
		],
		{ A: '#minecraft:planks' }
	);
});

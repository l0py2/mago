ServerEvents.recipes(event => {
	function newTool(item, silkTouch, recipePattern, recipeKeys) {
		event.shaped(
			`${item}[rarity="epic",enchantment_glint_override=false,`
			+ `enchantments={levels:{"minecraft:silk_touch":${silkTouch}}},`
			+ 'unbreakable={}]',
			recipePattern,
			recipeKeys
		);
	}

	const commonKeys = {
		A: '#minecraft:planks',
		B: '#c:rods/wooden'
	};

	newTool('minecraft:netherite_axe', 0,
		['AA',
		 'BA'],
		commonKeys
	);

	newTool('minecraft:netherite_hoe', 1,
		['AA',
		 ' B'],
		commonKeys
	);

	newTool('minecraft:netherite_pickaxe', 0,
		['A ',
		 'BA'],
		commonKeys
	);

	newTool('minecraft:netherite_shovel', 0,
		[' A',
		 'B '],
		commonKeys
	);

	newTool('minecraft:shears', 0,
		[' A',
		 'A '],
		{ A: '#minecraft:planks' }
	);

	newTool('minecraft:flint_and_steel', 0,
		['AB',
		 'BC'],
		{
			A: 'minecraft:flint',
			B: '#c:rods/wooden',
			C: '#c:stones'
		}
	);
});

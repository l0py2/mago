(() => {
const PRINT_BLOCK_MAP = false;
const ENABLE_REVERT_RECIPES = false;

const BLOCK_SUFFIXES = [
	'slab',
	'stairs',
	'wall',
	'fence',
	'pane'
];

const BLOCK_SUFFIX_BASE_VALUE = new Map([
	['slab', 2],
	['stairs', 1],
	['wall', 2],
	['fence', 2],
	['pane', 2]
]);

const MANUAL_BLOCKS = [
	['deepslate', 'minecraft:deepslate', 'block'],
	['sand', 'minecraft:sand', 'block'],
	['red_sand', 'minecraft:red_sand', 'block'],
	['copper', 'minecraft:copper_block', 'block'],
	['exposed_copper', 'minecraft:exposed_copper', 'block'],
	['weathered_copper', 'minecraft:weathered_copper', 'block'],
	['oxidized_copper', 'minecraft:oxidized_copper', 'block'],
	['waxed_copper', 'minecraft:waxed_copper_block', 'block'],
	['waxed_exposed_copper', 'minecraft:waxed_exposed_copper', 'block'],
	['waxed_weathered_copper', 'minecraft:waxed_weathered_copper', 'block'],
	['waxed_oxidized_copper', 'minecraft:waxed_oxidized_copper', 'block']
];

const UNIFIED_FAMILIES = [
	[
		'deepslate',
		'deepslate_brick', 'polished_deepslate', 'deepslate_tile',
		'cobbled_deepslate'
	],
	[
		'stone',
		'stone_brick', 'smooth_stone', 'cobblestone'
	],
	[
		'tuff',
		'polished_tuff', 'tuff_brick'
	],
	[
		'mossy_stone',
		'mossy_stone_brick', 'mossy_cobblestone'
	],
	[
		'blackstone',
		'polished_blackstone_brick', 'polished_blackstone'
	],
	[
		'sand',
		'sandstone', 'smooth_sandstone', 'cut_sandstone'
	],
	[
		'red_sand',
		'red_sandstone', 'smooth_red_sandstone', 'cut_red_sandstone'
	],
	// Modified copper is specified bellow (oxidized or waxed)
	[
		'copper',
		'cut_copper'
	]
];

['andesite', 'diorite', 'granite'].forEach(stone => {
	UNIFIED_FAMILIES.push([
		stone,
		`polished_${stone}`
	]);
});

[
	'exposed', 'weathered', 'oxidized',
	'waxed', 'waxed_exposed', 'waxed_weathered', 'waxed_oxidized'
].forEach(oxidationStage => {
	UNIFIED_FAMILIES.push([
		`${oxidationStage}_copper`,
		`${oxidationStage}_cut_copper`
	]);
});

const BLOCK_MAP = new Map();

const BLOCKS = [];

function insertBlock(family, block, suffix) {
	let blockFamily = BLOCK_MAP.get(family);

	if(blockFamily == undefined) {
		blockFamily = [];
		BLOCK_MAP.set(family, blockFamily);
	}

	blockFamily.push({
		id: block,
		suffix: suffix
	});
}

function deriveBasicBlock(blocks, block) {
	let mod = block.id.slice(0, block.id.indexOf(':'));
	let blockName = block.id.slice(block.id.indexOf(':') + 1);
	let blockPrefix = blockName.replace('_' + block.suffix, '');

	if(blocks.includes(`${mod}:${blockPrefix}_planks`)) {
		return `${mod}:${blockPrefix}_planks`;
	}

	if(blocks.includes(`${mod}:${blockPrefix}`)) {
		return `${mod}:${blockPrefix}`;
	}

	if(blocks.includes(`${mod}:${blockPrefix}s`)) {
		return `${mod}:${blockPrefix}s`;
	}

	if(blocks.includes(`${mod}:${blockPrefix}_block`)) {
		return `${mod}:${blockPrefix}_block`;
	}

	return undefined;
}

function printBlockMap() {
	console.log('=== BLOCK MAP ===');
	BLOCK_MAP.forEach((blocks, family) => {
		console.log(`${family}:`);

		blocks.forEach(block => {
			console.log(`- ${block.id} (${block.suffix})`);
		});
	});
}

function printFamiles() {
	console.log('=== BLOCK MAP (families) ===');
	BLOCK_MAP.forEach((blocks, family) => {
		console.log(`- ${family}`);
	});
}

ServerEvents.tags('item', event => {
	Ingredient.all.itemIds.forEach(item => {
		if(!Item.of(item).getBlock()) {
			return;
		}

		BLOCKS.push(item);

		BLOCK_SUFFIXES.forEach(suffix => {
			if(!item.endsWith('_' + suffix)) {
				return;
			}

			let suffixIndex = item.indexOf('_' + suffix);

			let family = item.slice(item.indexOf(':') + 1, suffixIndex);

			insertBlock(family, item, suffix);
		});
	});

	BLOCK_MAP.forEach((blocks, family) => {
		let basicBlock = undefined;

		for(let block of blocks) {
			basicBlock = deriveBasicBlock(BLOCKS, block);

			if(basicBlock != undefined) {
				break;
			}
		}

		if(basicBlock != undefined) {
			insertBlock(family, basicBlock, 'block');
		}
	});

	MANUAL_BLOCKS.forEach(block => {
		insertBlock(block[0], block[1], block[2]);
	})

	UNIFIED_FAMILIES.forEach(familyGroup => {
		let mainFamily = BLOCK_MAP.get(familyGroup[0]);

		if(mainFamily == undefined) {
			return;
		}

		for(let i = 1; i < familyGroup.length; i++) {
			let smallFamily = BLOCK_MAP.get(familyGroup[i]);

			smallFamily.forEach(block => {
				mainFamily.push(block);
			});

			BLOCK_MAP.delete(familyGroup[i]);
		}
	});

	if(PRINT_BLOCK_MAP) {
		printFamiles();
		printBlockMap();
	}

	BLOCK_MAP.forEach((blocks, family) => {
		blocks.forEach(block => {
			event.add(`kubejs:${block.suffix}/${family}`, block.id);
		});
	});
});

ServerEvents.recipes(event => {
	BLOCK_MAP.forEach((blocks, family) => {
		blocks.forEach(block => {
			event.remove({
				input: `#kubejs:${block.suffix}/${family}`,
				output: block.id
			});

			event.stonecutting(
				block.id,
				`#kubejs:${block.suffix}/${family}`
			);

			if(block.suffix == 'block') {
				event.remove({
					input: `#kubejs:block/${family}`,
					output: block.id
				});

				return;
			}

			if(Ingredient.of(`#kubejs:block/${family}`).itemIds[0] == 'minecraft:barrier') {
				return;
			}

			let blockBaseValue = BLOCK_SUFFIX_BASE_VALUE.get(block.suffix);

			if(blockBaseValue == undefined) {
				blockBaseValue = 1;
			}

			event.remove({
				output: block.id
			});

			event.stonecutting(
				Item.of(block.id, blockBaseValue),
				`#kubejs:block/${family}`
			);

			if(ENABLE_REVERT_RECIPES) {
				let familyBlocks = blocks.map(familyBlock => familyBlock.id);
				let basicBlock = deriveBasicBlock(familyBlocks, block);

				if(basicBlock == undefined) {
					return;
				}

				event.shapeless(
					basicBlock,
					[Item.of(block.id, blockBaseValue)]
				);
			}
		});
	});
});
})();

ServerEvents.tags('block', event => {
	event.removeAll('minecraft:needs_stone_tool');
	event.removeAll('minecraft:needs_iron_tool');
	event.removeAll('minecraft:needs_diamond_tool');

	event.removeAll('minecraft:incorrect_for_wooden_tool');
	event.removeAll('minecraft:incorrect_for_stone_tool');
	event.removeAll('minecraft:incorrect_for_gold_tool');
	event.removeAll('minecraft:incorrect_for_iron_tool');

	event.removeAll('minecraft:sword_efficient');

	Ingredient.all.itemIds.forEach(item => {
		let blockItem = Item.of(item);

		if(!blockItem.getBlock()) {
			return;
		}

		event.add('minecraft:mineable/axe', item);
		event.add('minecraft:mineable/shovel', item);
		event.add('minecraft:mineable/hoe', item);
		event.add('minecraft:mineable/pickaxe', item);
	});
});

ServerEvents.tags('block', event => {
	event.removeAll('minecraft:needs_stone_tool');
	event.removeAll('minecraft:needs_iron_tool');
	event.removeAll('minecraft:needs_diamond_tool');

	event.removeAll('minecraft:incorrect_for_wooden_tool');
	event.removeAll('minecraft:incorrect_for_stone_tool');
	event.removeAll('minecraft:incorrect_for_gold_tool');
	event.removeAll('minecraft:incorrect_for_iron_tool');
});

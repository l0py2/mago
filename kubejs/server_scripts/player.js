PlayerEvents.loggedIn(event => {
	event.player.setAttributeBaseValue('minecraft:player.block_interaction_range', 10);
	event.player.setAttributeBaseValue('minecraft:player.entity_interaction_range', 10);
});

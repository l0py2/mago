PlayerEvents.loggedIn(event => {
	event.player.setInvulnerable(true);
	event.player.setAttributeBaseValue('minecraft:generic.scale', 0.5);
	event.player.setAttributeBaseValue('neoforge:creative_flight', 1);

	event.player.setAttributeBaseValue('minecraft:player.block_interaction_range', 20);
	event.player.setAttributeBaseValue('minecraft:player.entity_interaction_range', 20);

	event.player.setAttributeBaseValue('minecraft:player.submerged_mining_speed', 1);
});

PlayerEvents.loggedIn(event => {
	event.player.setInvulnerable(true);
	event.player.setAttributeBaseValue('minecraft:generic.burning_time', 0);
	event.player.setAttributeBaseValue('minecraft:generic.max_health', 8);

	event.player.setAttributeBaseValue('minecraft:player.block_interaction_range', 10);
	event.player.setAttributeBaseValue('minecraft:player.entity_interaction_range', 10);
	event.player.setAttributeBaseValue('minecraft:player.submerged_mining_speed', 1);

	event.player.setAttributeBaseValue('neoforge:creative_flight', 1);
});

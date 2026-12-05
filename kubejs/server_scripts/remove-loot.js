LootJS.lootTables(event => {
	event.getLootTableIds().forEach(lootTableId => {
		let lootTable = event.getLootTable(lootTableId);

		if(lootTable.getLootType() != LootType.BLOCK) {
			lootTable.clear();
		}
	});
});

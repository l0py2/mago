BlockEvents.modification(event => {
	Ingredient.all.itemIds.forEach(item => {
		let blockItem = Item.of(item);

		if(!blockItem.getBlock()) {
			return;
		}

		let destroySpeed = 0.5;

		event.modify(item, block => {
			block.requiresTool = false;
			block.destroySpeed = destroySpeed;
		});
	});
});

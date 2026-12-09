BlockEvents.modification(event => {
	Ingredient.all.itemIds.forEach(item => {
		let blockItem = Item.of(item).getBlock();

		if(!blockItem) {
			return;
		}

		let destroySpeed = 0.5;

		event.modify(item, block => {
			block.requiresTool = false;
			block.destroySpeed = destroySpeed;
		});
	});
});

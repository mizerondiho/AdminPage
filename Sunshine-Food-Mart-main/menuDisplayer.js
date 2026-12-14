// Each menu item: image (png), description, price
const menuItems = [
  { id: 1, name: "Crispy chicken pieces", png: "images/chicken.png", description: "Golden and crunchy outside, juicy inside.", price: 9.99 },
  { id: 2, name: "Chicken noodle stir-fry", png: "images/noodles.png", description: "Wok-tossed noodles, veggies and chicken.", price: 11.49 },
];

// Add a new item, or update an existing one if the id already exists
function updateMenuItem(item) {
  const { id, name, png, description, price } = item;
  if (id === undefined) throw new Error("id is required");

  const index = menuItems.findIndex(i => i.id === id);

  if (index === -1) {
    // New item: all fields needed
    if (!name || !png || !description || price === undefined) {
      throw new Error("New items need name, png, description and price");
    }
    menuItems.push({ id, name, png, description, price: Number(price) });
  } else {
    // Existing item: only overwrite the fields you pass in
    const current = menuItems[index];
    menuItems[index] = {
      ...current,
      ...(name !== undefined && { name }),
      ...(png !== undefined && { png }),
      ...(description !== undefined && { description }),
      ...(price !== undefined && { price: Number(price) }),
    };
  }
  return menuItems;
}

// Optional: remove an item
function removeMenuItem(id) {
  const index = menuItems.findIndex(i => i.id === id);
  if (index !== -1) menuItems.splice(index, 1);
  return menuItems;
}

// Examples
updateMenuItem({ id: 3, name: "Hot wings", png: "images/wings.png", description: "Tossed in hot sauce.", price: 12.99 }); // adds
updateMenuItem({ id: 1, price: 10.49 }); // updates only the price
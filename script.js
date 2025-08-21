let inventory = [];

function findProductIndex(productName) {
  productName = productName.toLowerCase();
  return inventory.findIndex(item => item.name === productName);
}

function addProduct(product) {
  product.name = product.name.toLowerCase();
  const index = findProductIndex(product.name);

  if (index !== -1) {
    inventory[index].quantity += product.quantity;
    logMessage(`${product.name} quantity updated`);
  } else {
    inventory.push(product);
    logMessage(`${product.name} added to inventory`);
  }
  updateInventoryUI();
}

function removeProduct(productName, quantity) {
  productName = productName.toLowerCase();
  const index = findProductIndex(productName);

  if (index === -1) {
    logMessage(`${productName} not found`);
    return;
  }

  if (inventory[index].quantity < quantity) {
    logMessage(`Not enough ${productName} available, remaining pieces: ${inventory[index].quantity}`);
    return;
  }

  inventory[index].quantity -= quantity;

  if (inventory[index].quantity === 0) {
    inventory.splice(index, 1);
  } else {
    logMessage(`Remaining ${productName} pieces: ${inventory[index].quantity}`);
  }

  updateInventoryUI();
}

// UI Handling
function handleAdd() {
  const name = document.getElementById("addName").value.trim();
  const qty = parseInt(document.getElementById("addQty").value);
  if (!name || qty <= 0) return;
  addProduct({ name, quantity: qty });
  document.getElementById("addName").value = "";
  document.getElementById("addQty").value = "";
}

function handleRemove() {
  const name = document.getElementById("removeName").value.trim();
  const qty = parseInt(document.getElementById("removeQty").value);
  if (!name || qty <= 0) return;
  removeProduct(name, qty);
  document.getElementById("removeName").value = "";
  document.getElementById("removeQty").value = "";
}

function updateInventoryUI() {
  const list = document.getElementById("inventoryList");
  list.innerHTML = "";
  inventory.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ${item.quantity}`;
    list.appendChild(li);
  });
}

function logMessage(msg) {
  console.log(msg); // for test compatibility
  const logDiv = document.getElementById("logOutput");
  logDiv.innerHTML += msg + "<br>";
}

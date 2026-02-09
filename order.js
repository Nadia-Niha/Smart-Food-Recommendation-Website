let selectedFood = '';

function openOrderForm(name, price){
  selectedFood = `${name} - $${price}`;
  document.getElementById('selectedItem').textContent = `Item: ${selectedFood}`;
  document.getElementById('orderModal').style.display = 'flex';
}

function closeForm(){
  document.getElementById('orderModal').style.display = 'none';
}

// Form submit
document.getElementById('orderForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = this.name.value;
  const email = this.email.value;
  const address = this.address.value;

  alert(`✅ Order Confirmed!\n\nItem: ${selectedFood}\nName: ${name}\nEmail: ${email}\nAddress: ${address}\n\nThank you for ordering! 🍔`);

  // Close modal and reset form
  closeForm();
  this.reset();
});

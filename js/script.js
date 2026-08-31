
document.getElementById('bookBtn').addEventListener('click', function () {
  document.getElementById('reservations').scrollIntoView({ behavior: 'smooth' });
});

// Handle the reservation form submit using the DOM
document.getElementById('reservationForm').addEventListener('submit', function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById('name').value;
  const date = document.getElementById('date').value;

  alert("Thank you, " + name + "! Your table has been reserved for " + date + ".");

  event.target.reset(); // clear the form after submission
});

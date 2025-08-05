const tripButtons = document.querySelectorAll('.trip-toggle button');
const returnDateInput = document.getElementById('returnDate');
const searchResults = document.getElementById('searchResults');
const priceRange = document.getElementById('priceRange');
const priceVal = document.getElementById('priceVal');
const nonStopCheckbox = document.getElementById('nonStop');
const sortSelect = document.getElementById('sortSelect');
const airlineCheckboxes = document.querySelectorAll('.airlineFilter');

let allFlights = [];

tripButtons.forEach(button => {
  button.addEventListener('click', () => {
    tripButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    returnDateInput.style.display = button.dataset.type === 'round' ? 'block' : 'none';
  });
});

priceRange.addEventListener('input', () => {
  priceVal.textContent = priceRange.value;
  displayFilteredResults();
});

nonStopCheckbox.addEventListener('change', displayFilteredResults);
sortSelect.addEventListener('change', displayFilteredResults);
airlineCheckboxes.forEach(cb => cb.addEventListener('change', displayFilteredResults));

document.getElementById('flightForm').addEventListener('submit', function(e) {
  e.preventDefault();
  allFlights = [
    {
      from: "Delhi",
      to: "Goa",
      duration: 135,
      stops: 0,
      price: 4200,
      airline: "IndiGo",
      image: "https://1000logos.net/wp-content/uploads/2020/03/IndiGo-Logo-768x432.png"
    },
    {
      from: "Delhi",
      to: "Goa",
      duration: 230,
      stops: 1,
      price: 6750,
      airline: "Air India",
      image: "https://1000logos.net/wp-content/uploads/2020/04/Air-India-Logo-768x432.png"
    },
    {
      from: "Delhi",
      to: "Goa",
      duration: 155,
      stops: 0,
      price: 5100,
      airline: "IndiGo",
      image: "https://1000logos.net/wp-content/uploads/2020/03/IndiGo-Logo-768x432.png"
    }
  ];
  displayFilteredResults();
});

function displayFilteredResults() {
  const maxPrice = parseInt(priceRange.value);
  const nonStopOnly = nonStopCheckbox.checked;
  const selectedAirlines = Array.from(airlineCheckboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value);

  let filtered = allFlights.filter(flight => {
    return (
      flight.price <= maxPrice &&
      (!nonStopOnly || flight.stops === 0) &&
      (selectedAirlines.length === 0 || selectedAirlines.includes(flight.airline))
    );
  });

  const sortBy = sortSelect.value;
  if (sortBy === 'priceLow') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'priceHigh') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'duration') {
    filtered.sort((a, b) => a.duration - b.duration);
  }

  renderResults(filtered);
}

function renderResults(flights) {
  searchResults.innerHTML = '';
  if (flights.length === 0) {
    searchResults.innerHTML = "<p>No flights match your filters.</p>";
    return;
  }

  flights.forEach(flight => {
    const card = document.createElement('div');
    card.className = 'result-card';
    card.innerHTML = `
      <img class="airline-img" src="${flight.image}" alt="${flight.airline}" />
      <div class="result-info">
        <h3>${flight.from} to ${flight.to}</h3>
        <p>${flight.stops === 0 ? 'Non-stop' : '1 Stop'} • ${Math.floor(flight.duration / 60)}h ${flight.duration % 60}m</p>
      </div>
      <strong>₹${flight.price}</strong>
      <button onclick="alert('Flight booked successfully!')">Book</button>
    `;
    searchResults.appendChild(card);
  });
}

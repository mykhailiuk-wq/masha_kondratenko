document.querySelector('.search-button').addEventListener('click', function() {
  let products = document.querySelectorAll('.shop > article');
  const searchTerm = document.querySelector('.search-bar').value.toLowerCase();

  products.forEach(product => {
    const productName = product.querySelector('h3').textContent.toLowerCase();
    const productDescription = product.querySelector('p').textContent.toLowerCase();
    
    if (searchTerm === '' || productName.includes(searchTerm) || productDescription.includes(searchTerm)) {
      product.style.display = '';
    } else {
      product.style.display = 'none';
    }
  });
});

document.querySelector('.search-bar').addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    document.querySelector('.search-button').click();
  }
});

document.querySelector('#newsletter-subscribe').addEventListener('click', function(event) {
  let input = document.querySelector('.email-input');
  if (input.value.includes('@') && input.value.includes('.')) {
    alert('Thank you for subscribing to our newsletter!');
  } else {
    input.setCustomValidity('Please enter a valid email address.');
  }
  event.preventDefault();
});

document.querySelectorAll('.purchase-button').forEach(button => {
  button.addEventListener('click', function() {
    alert('Item added to cart!');
  });
});

document.querySelectorAll('.play-button').forEach(button => {
  button.addEventListener('click', function() {
    const isActive = button.classList.toggle('is-active');
    button.setAttribute('aria-pressed', String(isActive));
    button.setAttribute('aria-label', isActive ? 'Pause song' : 'Play song');
  });
});
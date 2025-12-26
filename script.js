// Shopping Cart functionality
let cart = [];

// Add to cart button functionality
document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.parentElement;
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.price').textContent;
            
            // Add to cart
            cart.push({
                name: productName,
                price: productPrice
            });
            
            // Show alert
            alert(productName + " ကို ဈေးခြင်းထဲသို့ထည့်ပြီးပါပြီ။");
            
            // Update cart count (if you add a cart icon later)
            updateCartCount();
        });
    });
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
});

function updateCartCount() {
    // This function will update cart count display
    console.log('Cart items: ', cart.length);
    // You can implement a cart icon with counter later
}
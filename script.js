document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navUl = document.querySelector('nav ul');
    if (menuToggle && navUl) {
        menuToggle.addEventListener('click', () => {
            navUl.classList.toggle('active');
            menuToggle.innerHTML = navUl.classList.contains('active') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
    }

    // Initialize Quote Cart
    let quoteCart = JSON.parse(localStorage.getItem('shatech_quote_cart')) || [];
    updateQuoteCount();

    // Add to Quote Functionality
    const addToQuoteBtns = document.querySelectorAll('.add-to-quote');
    addToQuoteBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productCard = e.target.closest('.product-card');
            if (productCard) {
                const title = productCard.querySelector('.product-title').innerText;
                const category = productCard.querySelector('.product-category').innerText;
                
                // Add to cart avoiding duplicates
                const isItemInCart = quoteCart.some(item => item.title === title);
                if (!isItemInCart) {
                    quoteCart.push({ title, category });
                    localStorage.setItem('shatech_quote_cart', JSON.stringify(quoteCart));
                    updateQuoteCount();
                    showNotification(`Added ${title} to your quote!`);
                } else {
                    showNotification(`${title} is already in your quote.`);
                }
            }
        });
    });

    // Populate Quote Flow
    const quoteItemsContainer = document.getElementById('quote-items');
    const quoteProductsInput = document.getElementById('selected-products');
    
    if (quoteItemsContainer) {
        renderQuoteItems();
    }

    function renderQuoteItems() {
        if (quoteCart.length === 0) {
            quoteItemsContainer.innerHTML = '<div class="empty-quote">Your quote request is empty. Add products to request a quote.</div>';
            if (quoteProductsInput) quoteProductsInput.value = '';
            return;
        }

        let html = '';
        let productsText = 'Selected Products:\n';
        
        quoteCart.forEach((item, index) => {
            html += `
                <div class="quote-item">
                    <div>
                        <div style="font-weight: 600;">${item.title}</div>
                        <div style="font-size: 0.85rem; color: var(--text-muted);">${item.category}</div>
                    </div>
                    <button class="remove-item" data-index="${index}"><i class="fas fa-trash-alt"></i></button>
                </div>
            `;
            productsText += `- ${item.title} (${item.category})\n`;
        });
        
        quoteItemsContainer.innerHTML = html;
        if (quoteProductsInput) quoteProductsInput.value = productsText;

        // Attach remove events
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.getAttribute('data-index');
                quoteCart.splice(index, 1);
                localStorage.setItem('shatech_quote_cart', JSON.stringify(quoteCart));
                updateQuoteCount();
                renderQuoteItems();
            });
        });
    }

    // Update floating cart count
    function updateQuoteCount() {
        const counts = document.querySelectorAll('.quote-count');
        counts.forEach(c => {
            c.innerText = quoteCart.length;
            c.style.display = quoteCart.length > 0 ? 'flex' : 'none';
        });
    }

    // Notification toast
    function showNotification(message) {
        let notif = document.getElementById('notification-toast');
        if (!notif) {
            notif = document.createElement('div');
            notif.id = 'notification-toast';
            notif.className = 'notification';
            document.body.appendChild(notif);
        }
        notif.innerText = message;
        notif.classList.add('show');
        
        // Hide after 3 seconds
        setTimeout(() => {
            notif.classList.remove('show');
        }, 3000);
    }
    
    // Header Scroll Effect
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.boxShadow = 'var(--shadow-md)';
                header.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                header.style.boxShadow = 'var(--shadow-sm)';
                header.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        });
    }
});

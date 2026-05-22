
// remove product
document.querySelectorAll('.btn-remove').forEach(btn => {
    btn.addEventListener('click', async (e) => {
        const itemId = e.target.dataset.itemId;

        await fetch('/cart/remove', {
            method: 'DELETE',
            headers: {'Content-Type' : 'application/json'},
            body: JSON.stringify({ cartItemId: itemId })
        }).then(() => location.reload());
    });
});

// update quantity Product
document.querySelectorAll('.qty-input').forEach(input => {
    input.addEventListener('change', async(e) => {
        const quantity = parseInt(e.target.value);
        const itemId = e.target.dataset.itemId;

        const res = await fetch('/cart/update', {
            method: 'PUT',
            headers: {'Content-Type' : 'application/json'},
            body: JSON.stringify({ cartItemId: itemId})
        });
        location.reload();
    });
});
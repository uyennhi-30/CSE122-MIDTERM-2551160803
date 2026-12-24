
var cart = [
    { id: 1, name: "Cà phê sữa đá", price: 35000, qty: 1 },
    { id: 2, name: "Matcha Latte", price: 55000, qty: 2 }
];

function formatMoney(number) {
    return number.toLocaleString("vi-VN") + " đ";
}

function renderCart() {
    var tbody = document.getElementById("cart-items");
    var html = "";
    var total = 0;
    var count = 0;
    if (cart.length === 0) {
        html = '<tr><td colspan="5" class="text-center">Giỏ hàng trống</td></tr>';
    } else {
        for (var i = 0; i < cart.length; i++) {
            var item = cart[i];
            var subtotal = item.price * item.qty;
            total = total + subtotal;
            count = count + item.qty;
            html = html +
                '<tr>' +
                    '<td>' + item.name + '</td>' +
                    '<td>' + formatMoney(item.price) + '</td>' +
                    '<td>' +
                        '<button class="btn btn-sm btn-light border" onclick="changeQty(' + i + ', -1)">-</button> ' +
                        item.qty + ' ' +
                        '<button class="btn btn-sm btn-light border" onclick="changeQty(' + i + ', 1)">+</button>' +
                    '</td>' +
                    '<td>' + formatMoney(subtotal) + '</td>' +
                    '<td><button class="btn btn-sm btn-danger" onclick="removeItem(' + i + ')">Xoá</button></td>' +
                '</tr>';
        }
    }
    tbody.innerHTML = html;
    document.getElementById("grand-total").innerHTML = formatMoney(total);
    document.getElementById("cart-count").innerHTML = count;
}

function addToCart(id, name, price) {
    var found = false;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
            cart[i].qty = cart[i].qty + 1;
            found = true;
            break;
        }
    }
    if (found === false) {
        cart.push({ id: id, name: name, price: price, qty: 1 });
    }
    renderCart();
}

function changeQty(index, delta) {
    cart[index].qty = cart[index].qty + delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    renderCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

function clearCart() {
    cart = [];
    renderCart();
}

function submitOrder(event) {
    event.preventDefault();
    var feedback = document.getElementById("feedback");
    var name = document.getElementById("hvt").value;
    if (cart.length === 0) {
        feedback.innerHTML = '<div class="alert alert-warning">Giỏ hàng đang trống!</div>';
        return;
    }
    feedback.innerHTML = '<div class="alert alert-success">Đặt hàng thành công! Cảm ơn ' + name + '.</div>';
    clearCart();
    document.getElementById("checkout-form").reset();
}
renderCart();
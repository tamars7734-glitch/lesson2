//חלק ב
const book = {
    title: "Shatul",
    author: "Yona Sapir",
    pages: 350,
    price: 80
};
console.log(`$DIL1 - $DIL2`);
book.inStock = true;
book.price = 100;
function bookCard(b) {
    return `
        <div>
            <h2>${b.title}</h2>
            <p>מחבר: ${b.author}</p>
            <p>מספר עמודים: ${b.pages}</p>
            <p>מחיר: ${b.price} ש"ח</p>
        </div>
    `;
}
document.body.innerHTML = bookCard(book);
function createBook(title, author, pages, price = 50) {
    return {
        title: title,
        author: author,
        pages: pages,
        price: price
    };
}
const book2 = createBook("Tik Mecsiko", "Chaim Grinboim", 310, 65);
document.body.innerHTML = `
    <div style="display: flex; gap: 20px;">
        ${bookCard(book)}
        ${bookCard(book2)}
    </div>
`;
function discount(b, percent) {
    b.price = b.price * (1 - percent / 100);
}
function addOne(n) {
    n = n + 1;
}
<button onclick="giveDiscount()">קבלי הנחה</button>
function giveDiscount() {
    discount(book, 10);

    document.body.innerHTML = `
        ${bookCard(book)}
        ${bookCard(book2)}
    `;
}
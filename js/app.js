let data = [];
let selectedRow = 1;

/* สร้างข้อมูล FG จำลอง */
function initData() {
    const products = [
        "Milk Powder",
        "Coffee Mix",
        "Cocoa Drink",
        "Energy Drink",
        "Protein Snack"
    ];

    for (let r = 1; r <= 27; r++) {
        for (let s = 1; s <= 5; s++) {

            if (Math.random() > 0.45) {
                data.push({
                    sku: `FG1-${r}-${s}`,
                    name: products[Math.floor(Math.random() * products.length)],
                    row: r,
                    shelf: s
                });
            }
        }
    }
}

initData();

/* render row list */
function renderRows() {
    const box = document.getElementById("rowList");
    box.innerHTML = "";

    for (let i = 1; i <= 27; i++) {
        box.innerHTML += `
            <div class="row-btn" onclick="selectRow(${i})">
                Row ${i}
            </div>
        `;
    }
}

/* select row */
function selectRow(r) {
    selectedRow = r;
    render();
}

/* render grid */
function render() {
    const grid = document.getElementById("grid");
    const search = document.getElementById("search").value.toLowerCase();

    let html = "";

    for (let s = 1; s <= 5; s++) {

        let item = data.find(d =>
            d.row === selectedRow &&
            d.shelf === s &&
            (d.sku.toLowerCase().includes(search) ||
             d.name.toLowerCase().includes(search))
        );

        if (item) {
            html += `
                <div class="slot filled" onclick='showDetail(${JSON.stringify(item)})'>
                    ${item.sku}
                </div>
            `;
        } else {
            html += `
                <div class="slot" onclick="showEmpty(${s})">
                    EMPTY
                </div>
            `;
        }
    }

    grid.innerHTML = html;
}

/* detail panel */
function showDetail(item) {
    document.getElementById("detailBox").innerHTML = `
        <div><b>SKU:</b> ${item.sku}</div>
        <div><b>Product:</b> ${item.name}</div>
        <div><b>Row:</b> ${item.row}</div>
        <div><b>Shelf:</b> ${item.shelf}</div>
    `;
}

/* empty slot */
function showEmpty(shelf) {
    document.getElementById("detailBox").innerHTML = `
        <div><b>Status:</b> EMPTY</div>
        <div><b>Row:</b> ${selectedRow}</div>
        <div><b>Shelf:</b> ${shelf}</div>
    `;
}

renderRows();
render();
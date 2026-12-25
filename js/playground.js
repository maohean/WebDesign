// js/playground.js — ប្តូរ Style របស់ #stage តាម <select>
const stage = document.getElementById("stage");
const code = document.getElementById("code");
const selects = document.querySelectorAll("select[data-prop]");

function update() {
    let css = ".container {\n    display: flex;\n";
    selects.forEach(function (sel) {
        stage.style.setProperty(sel.dataset.prop, sel.value);
        css += "    " + sel.dataset.prop + ": " + sel.value + ";\n";
    });
    code.textContent = css + "}";
}

selects.forEach(function (sel) {
    sel.addEventListener("change", update);
});

// អាចកំណត់តម្លៃតាម URL ឧ. flex-playground.html?justify-content=center
const params = new URLSearchParams(location.search);
selects.forEach(function (sel) {
    if (params.has(sel.dataset.prop)) sel.value = params.get(sel.dataset.prop);
});
update();

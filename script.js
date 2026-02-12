
function generate() {
    const dpi = parseInt(document.getElementById("dpi").value);
    if (!dpi) return alert("Enter DPI");

    let base = Math.min(200, Math.max(80, 200 - (dpi / 3)));

    document.getElementById("g").innerText = Math.round(base);
    document.getElementById("r").innerText = Math.round(base - 10);
    document.getElementById("x2").innerText = Math.round(base - 25);
    document.getElementById("x4").innerText = Math.round(base - 45);
    document.getElementById("s").innerText = Math.round(base - 60);
    document.getElementById("f").innerText = Math.round(base - 5);

    document.getElementById("result").classList.remove("hidden");
}

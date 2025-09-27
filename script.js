function downloadDocument(isFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isFail) {
                reject("Tải thất bại!");
            } else {
                resolve("Tải thành công!");
            }
        }, 2000);
    });
}
const statusEl = document.getElementById("status");
const btn = document.getElementById("downloadBtn");
btn.addEventListener("click", () => {
    statusEl.textContent = "Đang tải...";
    downloadDocument(false) // Thay false thành true để mô phỏng lỗi
        .then((message) => {
            statusEl.textContent = message;
        localStorage.setItem("downloadStatus", message);
        })
        .catch((error) => {
            statusEl.textContent = error;
        localStorage.setItem("downloadStatus", error);
        });
});
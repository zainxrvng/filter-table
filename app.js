const input = document.getElementById("searchInput");
const rows = document.querySelectorAll("#tableBody tr");

input.addEventListener("keyup", function () {
  const filter = input.value.toLowerCase();

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const text = row.textContent.toLowerCase();

    if (text.includes(filter)) {
      // show with staggered fade-in
      (function (index) {
        setTimeout(function () {
          row.style.display = "";
          row.classList.remove("opacity-0", "scale-95");
          row.classList.add("opacity-100", "scale-100");
        }, index * 60);
      })(i);
    } else {
      // fade-out smoothly with small delay
      (function (index) {
        setTimeout(function () {
          row.classList.remove("opacity-100", "scale-100");
          row.classList.add("opacity-0", "scale-95");
          setTimeout(function () {
            if (row.classList.contains("opacity-0")) {
              row.style.display = "none";
            }
          }, 200);
        }, index * 40);
      })(i);
    }
  }
});

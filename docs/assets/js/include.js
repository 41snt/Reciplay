const siteRoot = new URL("../../", document.currentScript.src);

function includeHTML(id, file) {
  fetch(file)
    .then(response => response.text())
    .then(data => {
      const placeholder = document.getElementById(id);
      placeholder.innerHTML = data;
      placeholder.querySelectorAll("[data-site-path]").forEach(link => {
        link.href = new URL(link.dataset.sitePath, siteRoot);
      });
    })
    .catch(err => console.log(err));
}

// Load header
includeHTML("headerPlaceholder", new URL("components/header.html", siteRoot));
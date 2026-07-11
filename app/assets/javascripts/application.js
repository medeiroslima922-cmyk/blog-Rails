document.addEventListener("DOMContentLoaded", function () {
  var themeButtons = document.querySelectorAll("[data-theme-value]");
  var savedTheme = localStorage.getItem("taskflow-theme") || "light";
  var photoInput = document.getElementById("profile-photo-input");
  var photoPreview = document.getElementById("profile-photo-preview");
  var profileInitials = document.querySelector(".profile-initials");
  var savedPhoto = localStorage.getItem("taskflow-profile-photo");

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("taskflow-theme", theme);

    themeButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.dataset.themeValue === theme);
    });
  }

  setTheme(savedTheme);

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setTheme(button.dataset.themeValue);
    });
  });

  if (savedPhoto && photoPreview) {
    photoPreview.src = savedPhoto;
    photoPreview.hidden = false;
    profileInitials.hidden = true;
  }

  if (photoInput) {
    photoInput.addEventListener("change", function () {
      var selectedPhoto = photoInput.files[0];

      if (!selectedPhoto || !selectedPhoto.type.startsWith("image/")) return;

      var reader = new FileReader();
      reader.onload = function (event) {
        photoPreview.src = event.target.result;
        photoPreview.hidden = false;
        profileInitials.hidden = true;
        localStorage.setItem("taskflow-profile-photo", event.target.result);
      };
      reader.readAsDataURL(selectedPhoto);
    });
  }
});

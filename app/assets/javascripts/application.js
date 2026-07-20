// Executa o código somente quando todo o HTML da página estiver carregado.
document.addEventListener("DOMContentLoaded", function () {
  // Mostra ou oculta a senha, inclusive após navegação Turbo.
  document.addEventListener("click", function (event) {
    var button = event.target.closest(".password-toggle");
    if (!button) return;

    var input = button.closest(".password-field").querySelector(".password-input");
    var isVisible = input.type === "text";

    input.type = isVisible ? "password" : "text";
    button.setAttribute("aria-label", isVisible ? "Mostrar senha" : "Ocultar senha");
    button.setAttribute("aria-pressed", String(!isVisible));
  });

  // Busca os botões usados para escolher o tema da interface.
  var themeButtons = document.querySelectorAll("[data-theme-value]");
  // Recupera o tema salvo no navegador ou usa o tema claro como padrão.
  var savedTheme = localStorage.getItem("taskflow-theme") || "light";
  // Seleciona os elementos relacionados ao envio e à exibição da foto de perfil.
  var photoInput = document.getElementById("profile-photo-input");
  var photoPreview = document.getElementById("profile-photo-preview");
  var profileInitials = document.querySelector(".profile-initials");
  // Recupera a foto de perfil salva anteriormente no navegador.
  var savedPhoto = localStorage.getItem("taskflow-profile-photo");

  // Aplica um tema, salva a escolha e atualiza o estado dos botões.
  function setTheme(theme) {
    // Define o atributo data-theme no elemento raiz para o CSS usar.
    document.documentElement.dataset.theme = theme;
    // Guarda a preferência para mantê-la nas próximas visitas.
    localStorage.setItem("taskflow-theme", theme);

    themeButtons.forEach(function (button) {
      // Indica, para acessibilidade, qual botão representa o tema ativo.
      button.setAttribute("aria-pressed", button.dataset.themeValue === theme);
    });
  }

  // Aplica o tema recuperado assim que a página abre.
  setTheme(savedTheme);

  themeButtons.forEach(function (button) {
    // Troca o tema ao clicar em um dos botões disponíveis.
    button.addEventListener("click", function () {
      setTheme(button.dataset.themeValue);
    });
  });

  // Mostra a foto salva, caso exista, no carregamento da página.
  if (savedPhoto && photoPreview) {
    photoPreview.src = savedPhoto;
    photoPreview.hidden = false;
    profileInitials.hidden = true;
  }

  // Adiciona o comportamento de pré-visualização quando há campo de foto.
  if (photoInput) {
    photoInput.addEventListener("change", function () {
      // Obtém o primeiro arquivo selecionado pelo usuário.
      var selectedPhoto = photoInput.files[0];

      // Interrompe se nenhum arquivo foi escolhido ou se ele não é uma imagem.
      if (!selectedPhoto || !selectedPhoto.type.startsWith("image/")) return;

      // Lê o arquivo no navegador para exibi-lo sem enviá-lo ao servidor.
      var reader = new FileReader();
      reader.onload = function (event) {
        // Atualiza a imagem exibida e esconde as iniciais do perfil.
        photoPreview.src = event.target.result;
        photoPreview.hidden = false;
        profileInitials.hidden = true;
        // Salva a imagem no navegador para ela continuar visível depois.
        localStorage.setItem("taskflow-profile-photo", event.target.result);
      };
      // Converte o arquivo selecionado em uma URL de dados para o FileReader.
      reader.readAsDataURL(selectedPhoto);
    });
  }
});


const form = document.getElementById("serverForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const nickname =
    document.getElementById("nickname").value.trim();

  const invite =
    document.getElementById("invite").value.trim();

  const password =
    document.getElementById("password").value;

  if (!nickname || !invite || !password) {
    result.textContent = "Заполни все поля!";
    return;
  }

  // Пароль не сохраняется и не отправляется.
  console.log("Тестовая заявка:", {
    nickname: nickname,
    invite: invite
  });

  result.textContent =
    "✓ Тестовая заявка успешно обработана!";

  form.reset();
});

// ---------- SECTION SWITCH ----------
function showSection(sectionId, element) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(sec => sec.classList.add('d-none'));

  document.getElementById(sectionId).classList.remove('d-none');

  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => link.classList.remove('active'));

  element.classList.add('active');
}


// ---------- PASSWORD VALIDATION ----------
function validatePassword() {
  const newPass = document.getElementById('newPass').value;
  const confirmPass = document.getElementById('confirmPass').value;
  const error = document.getElementById('passError');

  if (newPass !== confirmPass) {
    error.classList.remove('d-none');
    return false; // stop form submit
  }

  error.classList.add('d-none');
  alert("Password updated successfully");
  return false; // prevent page reload (frontend only)
}

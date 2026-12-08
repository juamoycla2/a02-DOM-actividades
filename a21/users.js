function UserProfile(name, role) {
  this.name = name;
  this.role = role;
  this.active = true;

  this.showInfo = function () {
    const status = this.active ? "activo" : "inactivo";
    return `${this.name} - ${this.role} - ${status}`;
  };

  this.deactivate = function () {
    this.active = false;
  };

  this.hasRole = function (roleToCheck) {
    return this.role === roleToCheck;
  };
}

const profiles = [
  new UserProfile("Ana", "admin"),
  new UserProfile("Luis", "editor"),
  new UserProfile("Eva", "lector"),
];

const profileSelect = document.getElementById("profileSelect");
const deactivateButton = document.getElementById("deactivateButton");
const result = document.getElementById("result");

function showProfiles() {
  let text = "";
  for (const profile of profiles) {
    text += profile.showInfo();
    if (profile.hasRole("admin")) {
      text += " (administrador)";
    }
    text += "\n";
  }
  result.textContent = text;
}

deactivateButton.addEventListener("click", function () {
  const selectedProfile = profiles[Number(profileSelect.value)];
  selectedProfile.deactivate();
  showProfiles();
});

showProfiles();

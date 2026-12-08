const NOT_AVAILABLE = "No disponible";

const completeContact = {
  name: "Marta",
  email: "marta@example.com",
  address: {
    city: "Castellón",
    postalCode: "12001",
  },
};

const contactWithoutAddress = {
  name: "Pablo",
  email: "pablo@example.com",
};

const contactWithoutEmail = {
  name: "Lucía",
  address: {
    city: "Valencia",
  },
};

function showContact(contact) {
  const name = contact.name ?? NOT_AVAILABLE;
  const email = contact.email ?? NOT_AVAILABLE;
  const city = contact.address?.city ?? NOT_AVAILABLE;
  return `Nombre: ${name} | Correo: ${email} | Ciudad: ${city}`;
}

const result = document.getElementById("result");
result.textContent =
  showContact(completeContact) + "\n" +
  showContact(contactWithoutAddress) + "\n" +
  showContact(contactWithoutEmail);

/*Part III

    Create an object company with name, location, and employees (array of names). Print the number of employees.
    Add a nested object ceo with name and age. Print the ceo name reversed using string functions.
    Update the location by replacing "Old" with "New" using string functions.
    Delete the ceo property.
    Create an object recipe with name, ingredients (array), and time. Print the last ingredient in uppercase.
    Add a property difficulty set to "easy". Convert it to lowercase before printing.
    Use Object.entries(recipe) to print all pairs. Then count how many keys it has using .length.
    Destructure the recipe to extract name and time. Print:

        "The recipe Pizza takes 20 minutes"

    Create an object classroom with teacher and students (array of objects: {name, grade}). Print the grade of the student whose name includes "Jo".
    Loop through the students array and print each student’s name in uppercase along with their grade.
    Use Object.entries(recipe) to print all key–value pairs.
*/

var company = {
	name: "Azul Bebê Jujuba Linha Aéreas",
	location: "Brazil",
	employees:
		"Pedro, João, Guilherme, Gabriel, Francisca, Fernada, Jordana, Matheus, Lucas, Jorge, Eduardo, Francisco, Rocha, Rafael, Danilo, Maria, Samanta",
};

var listaFuncionarios = company.employees
	.split(",")
	.map((n) => n.trim())
	.filter((n) => n != "");

var quantidadeFuncionarios = listaFuncionarios.length;

console.log(
	`Lista de funcionários: ${listaFuncionarios}\nQuantidade de funcioários: ${quantidadeFuncionarios}`
);

company.ceo = {
	name: "Senador Neil Armstrong",
	age: 58,
};

var nomeReverso = Array.from(company.ceo.name).reverse().join("");

console.log(nomeReverso);

company.location;

function updateLocation(company, newPlace) {
	localizacaoAntiga = company.location.oldPlace;
	localizacaoAtual = company.location.actualPlace;
	historico = company.location.history;

	historico.push(newPlace);
}

updateLocation(company, "Buenos Aires");

console.log(company.location);

delete company.ceo;

process.env["NODE_TLS_REJECT_UNAUTHORIZED"] = 0;

/**
 * Get a list of all characters
 */
async function getCharacters() {
	const response = await fetch("https://jsonplaceholder.typicode.com/users");
	const persons = await response.json();
	let personList = [];
	for(let p of persons) {
		personList.push(p.name, p.address.street, p.address.zipcode, p.address.city);
	}
	return personList;
}

/**
 * Get the identity firstname and lastname of every characters in the list
 */
async function getIdentity() {
	const response = await fetch("https://jsonplaceholder.typicode.com/users");
	const persons = await response.json();
	const sortedList = [];
	persons.map(p => sortedList.push(p.name));
	return sortedList;
}

/**
 * By providing an email or a list of them, returns the users that use these
 * @param {*} emailList 
 */
async function getUserByEmail(emailList) {
	const response = await fetch("https://jsonplaceholder.typicode.com/users");
	const persons = await response.json();
	const filtered = persons.filter(p => emailList.includes(p.email ));
	return filtered;
}

/**
 * Returns the users that matches a partial username substring
 * @param {*} partialUsername 
 */
async function getUserByPartialUsername(partialUsername) {
	const response = await fetch("https://jsonplaceholder.typicode.com/users");
	const persons = await response.json();
	const filtered = persons.filter(p => p.name.includes(partialUsername));
	return filtered;
}

// GET PROMISE FROM FUNCTION AND THEN CONSUMES IT IN A CONSOLE LOG
await getCharacters()
	.then(p => {
		console.log(p)
		console.log("#########################################################")
	});

await getIdentity()
	.then(p => {
		console.log(p)
		console.log("#########################################################")
	});

await getUserByEmail(["Sincere@april.biz", "Julianne.OConner@kory.org"])
	.then(p => {
		console.log(p)
		console.log("#########################################################")
	});

await getUserByPartialUsername("anne")
	.then(p => console.log(p));
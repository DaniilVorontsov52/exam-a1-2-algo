function premierElement(tab) {
	if (tab[(0, 1, 2)]) {
		console.log(tab[0]);
	} else {
		console.log(null);
	}
}

premierElement([1, 2, 3]); // Résultat attendu: 1
premierElement(["a", "b", "c"]); // Résultat attendu: "a"
premierElement([]); // Résultat attendu: null

function inverserTableau(tab) {
	if (tab[(0, 1, 2)]) {
        console.log(tab[2, 1, 0]);
        console.log(tab);
	} else {
		console.log([]);
	}
}

inverserTableau([1, 2, 3]); // Résultat attendu: [3, 2, 1]
inverserTableau(["a", "b", "c"]); // Résultat attendu: ["c", "b", "a"]
inverserTableau([]); // Résultat attendu: []

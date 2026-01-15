function dernierElement(tab) {
	if (tab[(0, 1, 2)]) {
		let max = tab.length - 1;
		console.log(tab[max]);
	} else if (tab[(0, 1)]) {
		let max = tab.length - 1;
		console.log(tab[max]);
	} else {
		console.log(null);
	}
}
dernierElement([10, 20, 30]); // Résultat attendu: 30
dernierElement(["JS", "HTML"]); // Résultat attendu: "HTML"
dernierElement([]); // Résultat attendu: null

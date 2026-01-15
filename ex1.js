function doublerSi(nombre, estDouble) {
	if (estDouble == true) {
		let double = nombre + nombre;
		console.log(double);
	} else {
		console.log(nombre);
	}
}

doublerSi(1, true); // Résultat attendu: 2
doublerSi(2, false); // Résultat attendu: 2

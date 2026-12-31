//this is the js script that makes the bot run. you shouldn't need to change anything here 

//this tells the script to run right away when your page loads
window.addEventListener("load", () => {

	//this is the typical tracery setup code
	var grammar = tracery.createGrammar(SummerGirlTracery);
	grammar.addModifiers(tracery.baseEngModifiers);

	//this function runs the tracery and inserts the output into the webpage
	function SummerGirlOutput() {
		var result = grammar.flatten("#origin#");
		var output = document.getElementById("output");
		var prev = output.innerHTML;
		output.innerHTML = result;
	// ...saving any previous output result into a new paragraph below
		if (prev) {
			const prevPara = output.parentElement.appendChild(document.createElement("p"));
			prevPara.innerHTML = prev;
		}
	}

	SummerGirlOutput(); //this runs the function and outputs the first output

	document.getElementById("new").addEventListener("click", SummerGirlOutput); //this makes a new output when the button is clicked
});

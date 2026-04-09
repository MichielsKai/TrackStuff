var DATA = JSON.parse(localStorage.getItem("DATA"))

var reloadSample = false

if (!DATA || reloadSample) {
    console.log("Loaded new sample data")
    DATA = [["💪", "Work Out", 0], ["🐄", "Eat Vegan", 0], ["📖", "Read Books", 0]]
    localStorage.setItem("DATA", JSON.stringify(DATA));
} else {
    console.log("Reloaded!")
    console.log(DATA)
}

const goalContainer = document.getElementById("goalContainer");
var indexCounter = 0
DATA.forEach(goal => {
    console.log(goal)
    var newGoalBlock = document.createElement("div");
    newGoalBlock.classList.add("goalBlock");

    var emojiText = document.createElement("h2");
    var emojiNodeText = document.createTextNode(goal[0]);
    emojiText.appendChild(emojiNodeText)
    newGoalBlock.appendChild(emojiText)

    var goalInfoDiv = document.createElement("div");
    goalInfoDiv.classList.add("goalText");
    
    var goalTitleText = document.createElement("h1");
    var goalTitleNodeText = document.createTextNode(goal[1]);
    goalTitleText.appendChild(goalTitleNodeText)
    goalInfoDiv.appendChild(goalTitleText)

    var goalAmountText = document.createElement("p");
    var goalAmounNodeText = document.createTextNode("Amount: " + goal[2]);
    goalAmountText.appendChild(goalAmounNodeText)
    goalInfoDiv.appendChild(goalAmountText)

    newGoalBlock.appendChild(goalInfoDiv)

    var buttonsDiv = document.createElement("div");
    buttonsDiv.classList.add("buttonsContainer");

    var goalAddButton = document.createElement("button");
    goalAddButton.addEventListener('click', function(e) {
    // Increase Amount and update DB
        var indexOfGoal = e.target.parentNode.parentNode.lastChild.textContent;
        DATA[indexOfGoal][2] = DATA[indexOfGoal][2] + 1;
        saveLocalData();
        e.target.parentNode.parentNode.childNodes[1].lastChild.textContent = "Amount: " + DATA[indexOfGoal][2]
    }
   );
    var goalAddButtonNodeText = document.createTextNode("Add");
    goalAddButton.appendChild(goalAddButtonNodeText)

    buttonsDiv.appendChild(goalAddButton)

    var goalRemoveButton = document.createElement("button");
    goalRemoveButton.addEventListener('click', function(e) {
    // Increase Amount and update DB
        var indexOfGoal = e.target.parentNode.parentNode.lastChild.textContent;
        DATA[indexOfGoal][2] = DATA[indexOfGoal][2] - 1;
        saveLocalData();
        e.target.parentNode.parentNode.childNodes[1].lastChild.textContent = "Amount: " + DATA[indexOfGoal][2]
    }
   );
    var goalRemoveButtonNodeText = document.createTextNode("Remove");
    goalRemoveButton.appendChild(goalRemoveButtonNodeText)

    buttonsDiv.appendChild(goalRemoveButton)

    newGoalBlock.appendChild(buttonsDiv)

    var idText = document.createElement("p");
    idText.classList.add("hidden");
    var idNodeText = document.createTextNode(indexCounter);
    idText.appendChild(idNodeText);
    newGoalBlock.appendChild(idText);

    goalContainer.appendChild(newGoalBlock)

    indexCounter++;
});

function saveLocalData() {
    localStorage.setItem("DATA", JSON.stringify(DATA));
}
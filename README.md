### WEBSITE LINK: <https://pwellly.github.io/checker-luhns-algorithm/>

<h1>Project Members</h1>

Alfonso, Jeirmeine
<br> Balatan, Christian Laurence
<br> Balic, Gabriel Roi
<br> Bayanay, Althea Thiannah Amor
<br> Briz, Pielle Ashley
<br> Carlos, Jan Vaughn Cedric
<br> Catig, Kyle Onyx
<br> Logdat, John Jerick
<br>

<h1>Project Roles</h1>

| Role | Assigned | Description |
| :--- | :--- | :--- |
| Program Logic | Alfonso, Jeirmeine <br> Balatan, Christian Laurence <br> Balic, Gabriel Roi | ◼︎Determines how the program should work. <br> ◼︎Creates the flowchart / pseudocode of the algorithm. |
| Programming | Balic, Gabriel Roi <br> Carlos, Jan Vaughn Cedric <br> Catig, Kyle Onyx | ◼︎Determines how to implement the program through code. <br> ◼︎Translates the created flowchart / pseudocode into the actual program <br> ◼︎(If applicable) Converts respective Java program into JavaScript programming language. |
| Website Layout & Designing | Bayanay, Althea Thiannah Amor <br> Logdat, John Jerick | ◼︎Conceptualizes and designs the webpage's visual appearance, structure, and layout. |
| HTML, CSS, & JS Integration | Briz, Pielle Ashley | ◼︎Translates the website design into a functional webpage using HTML & CSS. <br> ◼︎Implements and integrates interactive elements and website functionalities using JavaScript. |
| Website Administrator | Briz, Pielle Ashley | ◼︎Manages the website’s host server used by the program. |
| Quality Assurance (QA) Tester | Alfonso, Jeirmeine <br> Bayanay, Althea Thiannah Amor <br> Carlos, Jan Vaughn Cedric <br> Catig, Kyle Onyx <br> Logdat, John Jerick | ◼︎Tests the website's functionality and overall performance to identify the program’s logic error, and design inconsistencies. <br> ◼︎Ensures that the website operates as intended. |
| Project DevLog & Documentation | Briz, Pielle Ashley | ◼︎Maintains organized project documentation, ensuring the transparency and accountability of each member’s responsibilities. <br> ◼︎Records progress, updates, challenges, and lessons learned throughout the project’s development. |


<h1>Program Pseudocode</h1>

<br> FUNCTION verify(inputCardNumber)
<br>&emsp; IF CALL isCardValid(inputCardNumber) IS true AND CALL luhnsAlgorithm(inputCardNumber) IS true
<br>&emsp;&emsp; SET ELEMENT verifyText TEXT TO “VALID CARD NUMBER!”
<br>&emsp;&emsp; SET ELEMENT verifyText COLOR TO green
<br>&emsp;&emsp; SET ELEMENT verifyBox BORDER TO green
<br>&emsp;&emsp; SET ELEMENT verifyIcon IMAGE TO icon-valid
<br>&emsp; ELSE
<br>&emsp;&emsp; SET ELEMENT verifyText TEXT TO “INVALID CARD NUMBER!”
<br>&emsp;&emsp; SET ELEMENT verifyText COLOR TO red
<br>&emsp;&emsp; SET ELEMENT verifyBox BORDER TO red
<br>&emsp;&emsp; SET ELEMENT verifyIcon IMAGE TO icon-invalid
<br> END FUNCTION
<br>
<br> FUNCTION isCardValid(cardNumber)
<br>&emsp; CONSTANT cleanedCardNumber AS cardNumber REPLACE ALL “ “ WITH “ “
<br>&emsp; IF typeof cleanedCardNumber IS STRICTLY NOT A string
<br>&emsp;&emsp; RETURN false
<br>&emsp; RETURN true IF GREATER THAN 14 DIGITS AS cleanedCardNumber IS TRIMMED
<br> END FUNCTION
<br>
<br> FUNCTION LuhnsAlgorithm(cardNumber)
<br>&emsp; CONSTANT cleanedCardNumber AS cardNumber REPLACE ALL “ “ WITH “ “
<br>&emsp; LET sum BE 0
<br>&emsp; LET shouldDouble BE false
<br>&emsp; LET i BE cleanedCardNumber LENGTH - 1
<br>&emsp; WHILE counter IS GREATER THAN OR EQUAL TO 0
<br>&emsp;&emsp; 	LET digit BE THE NUMBER FROM INDEX i, STRICTLY 0-9 DIGITS
<br>&emsp;&emsp; 	IF shouldDouble IS true
<br>&emsp;&emsp;&emsp; COMPUTE digit MULTIPLY ITSELF BY 2
<br>&emsp;&emsp;&emsp; IF digit IS GREATER THAN 9
<br>&emsp;&emsp;&emsp;&emsp; COMPUTE digit REDUCE ITSELF BY 9
<br>&emsp;&emsp;&emsp; COMPUTE sum = sum + digit
<br>&emsp;&emsp;&emsp; COMPUTE shouldDouble TO NOT shouldDouble
<br>&emsp;&emsp;&emsp; LOOP
<br>&emsp; RETURN boolean IF sum MODULUS 10 IS EQUAL TO 0
<br> END FUNCTION

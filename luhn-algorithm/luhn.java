import java.util.Scanner;

public class luhn {
    public static void main() {
        // Initialize
        Scanner userInput = new Scanner(System.in);
        String number = "";

        // Ask for card number
        do {
            System.out.print("Enter credit / debit card number: ");
            number = userInput.next();

            if (isInputNumber(number) == false) {
                System.out.println("That is NOT a VALID NUMBER. Try Again!");
            }
        } while (isInputNumber(number) == false);

        System.out.println("Your card is VALID. Its card type is: " + verifyCardType(number).toUpperCase());
        userInput.close();
    }


    // Check if the user inputs a VALID NUMBER
    public static boolean isInputNumber(String number) {
        if (number == null || number.isEmpty()) {
            return false;
        }
        if (number.substring(number.length() - 1).equalsIgnoreCase("l")) {
            return false;
        }

        try {
            Long.parseLong(number);
            return true;
        } catch (NumberFormatException e) {
            return false;
        }
    }

    // Check what TYPE of CARD the number is
    public static String verifyCardType(String number) {
        String cardType = "";
        String[][] cardTypeList = {
            {"0", "CARD"},
            {"1", "CARD"},
            {"2", "CARD"},
            {"3", "CARD"},
            {"4", "Visa"},
            {"5", "Mastercard"},
            {"6", "CARD"},
            {"7", "CARD"},
            {"8", "CARD"},
            {"9", "CARD"}
        };
        
        for (int i = 0; i < cardTypeList.length; i++) {
            if (number.substring(0, 1).equalsIgnoreCase(cardTypeList[i][0])) cardType = cardTypeList[i][1];
        }

        return cardType;
    }
}
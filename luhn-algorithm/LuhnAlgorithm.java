import java.util.Scanner;

public class LuhnAlgorithm {
        public static boolean isValidCardID(String cardNumber) {
        if (cardNumber == null) {
            return false;
        }

        String cleaned = cardNumber.replaceAll("[\\s-]", "");

        if (cleaned.length() < 2 || !isNumeric(cleaned)) {
            return false;
        }

        int sum = 0;
        boolean shouldDouble = false;

        for (int i = cleaned.length() - 1; i >= 0; i--) {
            int digit = Character.getNumericValue(cleaned.charAt(i));

            if (shouldDouble) {
                digit *= 2;
                if (digit > 9) {
                    digit -= 9;
                }
            }

            sum += digit;
            shouldDouble = !shouldDouble;
        }

        return sum % 10 == 0;
    }

    private static boolean isNumeric(String str) {
        for (int i = 0; i < str.length(); i++) {
            if (!Character.isDigit(str.charAt(i))) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter card number: ");
        String Cardno = scanner.nextLine();

        boolean isValid = isValidCardID(Cardno);
        System.out.println("Valid card number: " + isValid);

        scanner.close();
    }
}

public class InspectBytecode {

    public void showMessage() {
        System.out.println("Hello from Bytecode Example");
    }

    public static void main(String[] args) {

        InspectBytecode obj = new InspectBytecode();
        obj.showMessage();
    }
}
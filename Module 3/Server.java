import java.io.*;
import java.net.*;

public class Server {
    public static void main(String[] args) throws Exception {

        ServerSocket server = new ServerSocket(9000);
        System.out.println("Server started... waiting for client");

        Socket socket = server.accept();
        System.out.println("Client connected");

        BufferedReader in = new BufferedReader(
                new InputStreamReader(socket.getInputStream())
        );

        String msg = in.readLine();
        System.out.println("Client says: " + msg);

        server.close();
    }
}

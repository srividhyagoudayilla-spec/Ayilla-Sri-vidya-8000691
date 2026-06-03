import java.sql.*;

public class StudentDAO {

    public static void main(String[] args) {

        try {

            Connection con = DriverManager.getConnection(
                    "jdbc:mysql://localhost:3306/studentdb",
                    "root",
                    "password");

            PreparedStatement ps =
                    con.prepareStatement(
                            "INSERT INTO students VALUES(?,?)");

            ps.setInt(1,101);
            ps.setString(2,"Ravi");

            ps.executeUpdate();

            PreparedStatement update =
                    con.prepareStatement(
                            "UPDATE students SET name=? WHERE id=?");

            update.setString(1,"Kiran");
            update.setInt(2,101);

            update.executeUpdate();

            System.out.println("Record Updated");

            con.close();

        } catch(Exception e) {
            System.out.println(e);
        }
    }
}
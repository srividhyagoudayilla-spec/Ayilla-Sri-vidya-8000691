import java.util.List;

record Person(String name, int age) {}

public class RecordDemo {

    public static void main(String[] args) {

        List<Person> persons = List.of(
                new Person("Ravi",20),
                new Person("Kiran",17),
                new Person("Deepa",22)
        );

        persons.stream()
               .filter(p -> p.age() >= 18)
               .forEach(System.out::println);
    }
}
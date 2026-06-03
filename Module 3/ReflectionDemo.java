import java.lang.reflect.Method;

class Sample {

    public void display() {
        System.out.println("Reflection Example");
    }
}

public class ReflectionDemo {

    public static void main(String[] args)
            throws Exception {

        Class<?> c =
                Class.forName("Sample");

        Object obj =
                c.getDeclaredConstructor().newInstance();

        Method m =
                c.getMethod("display");

        m.invoke(obj);

        for(Method method :
                c.getDeclaredMethods()) {

            System.out.println(
                    method.getName());
        }
    }
}
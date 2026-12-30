@SpringBootApplication @EnableEurekaServer
public class Eureka{public static void main(String[] a){SpringApplication.run(Eureka.class,a);}}

// In a client service (separate file, with @EnableFeignClients):
// @FeignClient("course-service") interface CourseClient{ @GetMapping("/courses/{id}") String get(@PathVariable int id); }

@RestController @RequestMapping("/students")
public class StudentController {
  record Student(int studentId,String studentName,String department,String email,double marks){}
  private final Map<Integer,Student> db=new ConcurrentHashMap<>();
  @GetMapping Collection<Student> all(){return db.values();}
  @GetMapping("/{id}") ResponseEntity<Student> one(@PathVariable int id){return ResponseEntity.of(Optional.ofNullable(db.get(id)));}
  @PostMapping Student add(@RequestBody Student s){db.put(s.studentId(),s);return s;}
  @PutMapping("/{id}") Student update(@PathVariable int id,@RequestBody Student s){db.put(id,s);return s;}
  @DeleteMapping("/{id}") void delete(@PathVariable int id){db.remove(id);}
}

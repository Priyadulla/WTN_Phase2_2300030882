@RestControllerAdvice
public class GlobalExceptionHandler{
  @ExceptionHandler(StudentNotFoundException.class)
  ResponseEntity<String> notFound(StudentNotFoundException e){return ResponseEntity.status(404).body(e.getMessage());}
  @ExceptionHandler(MethodArgumentNotValidException.class)
  ResponseEntity<String> invalid(MethodArgumentNotValidException e){return ResponseEntity.badRequest().body("Invalid input");}
}
// DTO: @NotBlank name, @Email email, @Min(0) @Max(100) marks

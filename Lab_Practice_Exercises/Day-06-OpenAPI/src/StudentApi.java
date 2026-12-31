@Tag(name="Students")
@RestController
class StudentApi{
  @Operation(summary="Get a student")
  @ApiResponse(responseCode="200",description="Found")
  @GetMapping("/students/{id}") String get(@PathVariable int id){return "Student "+id;}
}
// Dependency: springdoc-openapi-starter-webmvc-ui; open /swagger-ui.html

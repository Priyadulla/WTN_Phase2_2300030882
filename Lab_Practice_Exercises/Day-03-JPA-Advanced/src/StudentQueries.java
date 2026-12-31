public interface StudentQueries extends JpaRepository<Student,Long>{
  Page<Student> findByDepartment(String department,Pageable page);
  @Query("select s from Student s where s.marks >= :min order by s.marks desc")
  List<Student> toppers(@Param("min") double min);
}
// Usage: findAll(PageRequest.of(0,5,Sort.by("studentName")))

public interface StudentRepository extends JpaRepository<Student,Long>{
  List<Student> findByDepartment(String department);
  List<Student> findByStudentName(String studentName);
  List<Student> findByMarksGreaterThan(double marks);
}

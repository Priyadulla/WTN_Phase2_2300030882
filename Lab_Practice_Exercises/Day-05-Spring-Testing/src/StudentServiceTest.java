@ExtendWith(MockitoExtension.class)
class StudentServiceTest{
  @Mock StudentRepository repo;
  @InjectMocks StudentService service;
  @Test void findsStudent(){
    Student s=new Student();
    when(repo.findById(1L)).thenReturn(Optional.of(s));
    assertSame(s,service.findById(1L));
    verify(repo).findById(1L);
  }
}

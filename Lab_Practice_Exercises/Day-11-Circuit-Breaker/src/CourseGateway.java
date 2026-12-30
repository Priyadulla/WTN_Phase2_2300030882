@Service
class CourseGateway{
  private final CourseClient client;
  CourseGateway(CourseClient c){client=c;}
  @CircuitBreaker(name="course",fallbackMethod="fallback")
  public String course(int id){return client.get(id);}
  String fallback(int id,Throwable t){return "Course service unavailable";}
}

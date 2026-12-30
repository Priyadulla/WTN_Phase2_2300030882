@Component
class StudentEvents{
  private final KafkaTemplate<String,String> kafka;
  StudentEvents(KafkaTemplate<String,String> k){kafka=k;}
  void publish(String name){kafka.send("student-events",name);}
  @KafkaListener(topics="student-events",groupId="marks")
  void consume(String name){System.out.println("Registered: "+name);}
}

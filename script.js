const studentForm=document.getElementBuId('studentForm');
const studentList=document.getElementBuId('studentList');
const errordiv=document.getElementBuId('error');
const Student =[];
studentForm.addEventLister('submit',function(event){
    event.preventDefault();
    const studentId=document.getElementBuId('studentid').value;
    const studentName=document.getElementBuId('studentName').value;
    const studentAge=document.getElementBuId('studentAge').value;
    try{
        addStudent(studentId,studentName,studentAge);
        displayStudents();
        error.textContent='';
    }catch(error){
        errordiv.textContent=error.message;
    }
    studentForm.reset();
    });
    function addStudent(id,name,age){
        if(!id||!name||!age){
            throw new Error('all fields are required');
        }
        if(isNan(age)||age<=0){
            throw new Error('allfields are required');
        }
        const studentExists=Student.some(Student=>student.id===id);
        if(studentExists){
             throw new Error('Student id already exists');
        }
        const student={
            id,
            name,
            age:parseInt(age,10)
        };
        students.push(student);

    }
    function displaystudetns(){
        studentList.innerHTML='';
        Student.forEach(Student=>{
            const li=document.createElemnet('li');
            li.textcontent=`id:$(Student.name),age:$(Student.age),name:$(Student.name)`;
            studentList.appendchild(li)
        });
    }
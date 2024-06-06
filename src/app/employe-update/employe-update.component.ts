import { Component } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { Employee } from '../employee.model';

@Component({
  selector: 'app-employe-update',
  templateUrl: './employe-update.component.html',
  styleUrl: './employe-update.component.css'
})
export class EmployeUpdateComponent {
  employeeFormupdate:FormGroup;
  
  
  constructor(private employeservice:EmployeeService,private fb :FormBuilder){
    this.employeeFormupdate=this.fb.group({
      id:['',Validators.required],
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]], 
    }

    );
  }
  onSubmit(){
    if(this.employeeFormupdate.valid){
      const employeeupdated:Employee=this.employeeFormupdate.value;
      this.employeservice.updateEmployee(employeeupdated.id,employeeupdated).subscribe(Response=>{
        console.log("done",Response);window.location.reload();
      },Error=>{console.log("error",Error)});
    }
  }

}

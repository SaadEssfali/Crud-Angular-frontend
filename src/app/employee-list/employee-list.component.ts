import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { Employee } from '../employee.model';
import { FormBuilder,Validators ,FormGroup} from '@angular/forms';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  employeeformupdate:FormGroup;
  ememployeetoupdate: Employee | null = null;
  ememployeetodelete:number=-1;
  updateSuccess: boolean = false;
  deleteSuccess:boolean=false;
  constructor(private employeeService: EmployeeService,private fb :FormBuilder) {
    this.employeeformupdate=this.fb.group({
      id:['',Validators.required],
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]], 
    }

    );
   
   }

  ngOnInit(): void {
    this.employeeService.getAllEmployees().subscribe(employees => {
      this.employees = employees;
    });
  }
  deleteItem(id:number){
      this.employeeService.deleteEmployee(id).subscribe(response=>{
        console.log("done",response);
        this.deleteSuccess=true;
        setTimeout(() => this.deleteSuccess = false, 3000);
        const index=this.employees.findIndex(Employee=>Employee.id===id);
        if(index!==-1){
          this.employees.splice(index, 1);
        }
      },error=>{
        console.log(error);
      })
  }
  recupereemployee(employee: Employee): void {
    this.employeeformupdate.setValue({
      id: employee.id,
      nom: employee.nom,
      prenom: employee.prenom,
      email: employee.email
    });
  
    // Log values for debugging
    console.log('Employee to update:', this.ememployeetoupdate);
    console.log('Form values:', this.employeeformupdate.value);
  }
  affectertodelete(employe:Employee):void{
      this.ememployeetodelete=employe.id;
  }
  
 onSubmit(): void {
    if (this.employeeformupdate.valid) {
      const ememployeetoupdate = this.employeeformupdate.value;
      this.employeeService.updateEmployee(ememployeetoupdate.id, ememployeetoupdate).subscribe(
        response => {
          console.log("done", response);
          this.updateSuccess = true;
          setTimeout(() => this.updateSuccess = false, 3000);
          
          const index = this.employees.findIndex(empa => empa.id === ememployeetoupdate.id);
          if (index !== -1) {
            this.employees[index] = ememployeetoupdate;
          }
        },
        error => {
          console.log("error", error);
        }
      );
    }
  }
}

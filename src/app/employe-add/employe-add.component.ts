import { Component } from '@angular/core';
import { Employee } from '../employee.model';
import { EmployeeService } from '../employee.service';
import { FormGroup } from '@angular/forms';
import { FormBuilder } from '@angular/forms';
import { Validators } from '@angular/forms';
import {  Output, EventEmitter } from '@angular/core';


@Component({
  selector: 'app-employe-add',
  templateUrl: './employe-add.component.html',
  styleUrl: './employe-add.component.css',
  
})
export class EmployeAddComponent {
  employeeForm: FormGroup
  createdSuccesfully: boolean;
  @Output() employeeAdded = new EventEmitter<Employee>();

  constructor(private employeeService: EmployeeService, private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]], 
    });
    this.createdSuccesfully =false;
  }
  


  onSubmit() {
    if (this.employeeForm.valid) {
      const newEmployee: Employee = this.employeeForm.value;
      this.employeeService.createEmployee(newEmployee).subscribe(response => {
        console.log('Employee created!', response);
        this.createdSuccesfully=true;
        this.employeeAdded.emit(newEmployee);
        setTimeout(()=>this.createdSuccesfully=false,3000);

      }, error => {
        console.error('Error creating employee', error);
      });
      
      
    }
    
  }

}
